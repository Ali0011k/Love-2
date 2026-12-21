import { handle, telegram } from "../../../lib/bot.mjs";
import { openPair } from "../../../lib/pair.mjs";

export async function POST(request) {
  const { TELEGRAM_WEBHOOK_SECRET: secret, TELEGRAM_BOT_TOKEN: token } =
    process.env;
  if (!token || !secret) return new Response(null, { status: 503 });
  if (request.headers.get("x-telegram-bot-api-secret-token") !== secret)
    return new Response(null, {
      status: 403,
      headers: { "X-Hana-Pairing": "1" },
    });
  const pair = new URL(request.url).searchParams.get("pair");
  let members = process.env;
  if (pair !== null) {
    try {
      members = openPair(secret, pair);
    } catch {
      return new Response(null, { status: 403 });
    }
  }
  const update = await request.json().catch(() => null);
  if (!Number.isSafeInteger(update?.update_id))
    return new Response(null, { status: 400 });
  try {
    await handle(update, members, (method, data) =>
      telegram(token, method, data),
    );
  } catch {
    // Don't replay a delivered letter if the final confirmation failed.
    console.error("Telegram update failed", update.update_id);
  }
  return Response.json({ ok: true });
}
