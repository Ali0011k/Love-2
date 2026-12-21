import { randomBytes } from "node:crypto";
import { sealPair, openPair } from "../lib/pair.mjs";

export async function register({
  api,
  origin,
  secret,
  username,
  replace = false,
  log = console.log,
}) {
  const hook = await api("getWebhookInfo", {});
  const url = new URL("/api/telegram", origin);
  let pair;
  if (hook.url && !replace) {
    const current = new URL(hook.url);
    if (
      current.origin !== origin ||
      current.pathname !== url.pathname ||
      !current.searchParams.has("pair")
    )
      throw Error(
        "وب‌هوک فعلی تغییر نکرد. برای ثبت مجدد هر دو نفر از --replace استفاده کن.",
      );
    pair = current.searchParams.get("pair");
    openPair(secret, pair);
  } else {
    if (hook.url) await api("deleteWebhook", { drop_pending_updates: false });
    const invite = () => randomBytes(24).toString("base64url");
    const codes = [invite(), invite()];
    const ids = [null, null];
    const end = Date.now() + 15 * 60 * 1000;
    log(
      "لینک اول فقط برای علی و دومی فقط برای هاناست. هر دو نفر تا ۱۵ دقیقه Start را بزنید. این پنجره را باز نگه دار.",
    );
    log("Ali   https://t.me/" + username + "?start=" + codes[0]);
    log("Hana  https://t.me/" + username + "?start=" + codes[1]);
    let offset = 0;
    while (ids.includes(null)) {
      if (Date.now() > end)
        throw Error("مهلت تمام شد. راه‌اندازی را دوباره اجرا کن.");
      const updates = await api("getUpdates", {
        offset,
        timeout: 15,
        allowed_updates: ["message"],
      });
      for (const { message: m, update_id } of updates) {
        offset = update_id + 1;
        if (
          m?.chat?.type !== "private" ||
          !m.from ||
          m.from.is_bot ||
          m.chat.id !== m.from.id
        )
          continue;
        const slot = codes.findIndex((code) => m.text === "/start " + code);
        if (slot < 0 || ids[slot]) continue;
        if (ids.includes(m.from.id)) {
          log("هر لینک را با یک حساب جدا باز کنید.");
          continue;
        }
        ids[slot] = m.from.id;
        log(slot === 0 ? "علی وصل شد." : "هانا وصل شد.");
      }
    }
    pair = sealPair(secret, ...ids);
  }
  url.searchParams.set("pair", pair);
  await api("setWebhook", {
    url: url.href,
    secret_token: secret,
    allowed_updates: ["message", "callback_query"],
  });
}
