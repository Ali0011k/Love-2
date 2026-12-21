import nextEnv from "@next/env";
import { telegram } from "../lib/bot.mjs";
nextEnv.loadEnvConfig(process.cwd());
const {
  TELEGRAM_WEBHOOK_SECRET: secret,
  TELEGRAM_BOT_TOKEN: token,
  NEXT_PUBLIC_TELEGRAM_BOT: name,
} = process.env;
try {
  const url = new URL(process.argv[2]);
  if (
    url.protocol !== "https:" ||
    !token ||
    !/^[\w-]{32,256}$/.test(secret || "")
  )
    throw Error();
  const me = await telegram(token, "getMe", {});
  if (me.username.toLowerCase() !== name?.replace(/^@/, "").toLowerCase())
    throw Error();
  await telegram(token, "setWebhook", {
    url: url.origin + "/api/telegram",
    secret_token: secret,
    allowed_updates: ["message", "callback_query"],
  });
  console.log("Webhook enabled for @" + me.username + " on " + url.origin);
} catch {
  console.error(
    "Check the HTTPS site URL, token, username, webhook secret and Telegram connectivity.",
  );
  process.exitCode = 1;
}
