import nextEnv from "@next/env";
import { setDefaultResultOrder } from "node:dns";
import { setDefaultAutoSelectFamily } from "node:net";
import { telegram } from "../lib/bot.mjs";
import { register } from "./pairing.mjs";

nextEnv.loadEnvConfig(process.cwd());
setDefaultResultOrder("ipv4first");
setDefaultAutoSelectFamily(false);

const {
  TELEGRAM_WEBHOOK_SECRET: secret,
  TELEGRAM_BOT_TOKEN: token,
  NEXT_PUBLIC_TELEGRAM_BOT: name,
} = process.env;

let stage = "تنظیمات";
async function api(method, data) {
  stage = "Telegram " + method;
  for (let attempt = 0; ; attempt++) {
    try {
      return await telegram(token, method, data);
    } catch (error) {
      const transient =
        error.name === "TimeoutError" ||
        [
          "ETIMEDOUT",
          "ECONNRESET",
          "EAI_AGAIN",
          "UND_ERR_CONNECT_TIMEOUT",
        ].includes(error.cause?.code);
      if (
        !transient ||
        attempt >= 2 ||
        !["getMe", "getUpdates", "getWebhookInfo"].includes(method)
      )
        throw error;
      console.warn(stage + " — تلاش دوباره برای اتصال…");
    }
  }
}

async function setup() {
  const [address] = process.argv.slice(2);
  if (!URL.canParse(address) || new URL(address).protocol !== "https:")
    throw Error("آدرس کامل سایت را با https وارد کن.");
  const { origin } = new URL(address);
  if (!token) throw Error("مقدار TELEGRAM_BOT_TOKEN در .env.local خالی است.");
  if (!/^[\w-]{32,256}$/.test(secret || ""))
    throw Error(
      "مقدار TELEGRAM_WEBHOOK_SECRET باید ۳۲ تا ۲۵۶ حرف انگلیسی، عدد، خط تیره یا زیرخط باشد.",
    );
  if (!name) throw Error("نام ربات را در NEXT_PUBLIC_TELEGRAM_BOT وارد کن.");

  const me = await api("getMe", {});
  if (me.username.toLowerCase() !== name.replace(/^@/, "").toLowerCase())
    throw Error("توکن متعلق به نام کاربری NEXT_PUBLIC_TELEGRAM_BOT نیست.");
  console.log("Telegram OK @" + me.username);

  stage = "Vercel";
  // A deliberately unauthenticated request tests readiness without sending credentials.
  const check = await fetch(origin + "/api/telegram", {
    method: "POST",
    body: "{}",
    redirect: "manual",
    signal: AbortSignal.timeout(15000),
  });
  if (check.status === 503)
    throw Error(
      "در نسخه‌ی منتشرشده TELEGRAM_BOT_TOKEN یا TELEGRAM_WEBHOOK_SECRET تنظیم نشده. مقادیر Production را بررسی و دوباره دیپلوی کن.",
    );
  if (check.status !== 403)
    throw Error("مسیر /api/telegram در دسترس نیست. HTTP " + check.status);
  if (check.headers.get("x-hana-pairing") !== "1")
    throw Error(
      "آخرین نسخه‌ی پروژه با قابلیت ثبت خودکار را روی همین دامنه دیپلوی کن.",
    );
  if (process.argv.includes("--check")) {
    console.log("Webhook endpoint ready. No Telegram settings changed.");
    return;
  }
  await register({
    api,
    origin,
    secret,
    username: me.username,
    replace: process.argv.includes("--replace"),
  });
  console.log("Webhook enabled for @" + me.username + " on " + origin);
}

setup().catch((error) => {
  const code = error.cause?.code || error.name;
  let reason = "اتصال برقرار نشد (" + code + ").";
  if (/^[آ-ی]|^Telegram \w+ failed \(\d+\)$/.test(error.message))
    reason = error.message;
  if (error.message === "Telegram getMe failed (401)")
    reason = "توکن تلگرام معتبر نیست.";
  if (error.message === "Telegram getUpdates failed (409)")
    reason = "یک نمونه‌ی دیگر ربات در حال دریافت پیام‌هاست.";
  if (
    error.code === "ERR_OSSL_BAD_DECRYPT" ||
    error.message.includes("unable to authenticate data")
  )
    reason =
      "کلید فعلی با ثبت قبلی تطابق ندارد. برای ثبت مجدد از --replace استفاده کن.";
  console.error(stage + " — " + reason);
  process.exitCode = 1;
});
