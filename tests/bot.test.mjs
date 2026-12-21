import { test } from "node:test";
import assert from "node:assert/strict";
import { handle } from "../lib/bot.mjs";
const env = { ALI_CHAT_ID: "11", HANA_CHAT_ID: "22" };
async function run(id, text, action, type = "private", config = env) {
  const calls = [];
  const message = { chat: { type, id }, from: { id }, text };
  const update = action
    ? { callback_query: { id: "q", from: { id }, message, data: action } }
    : { message };
  await handle(update, config, async (method, data) => {
    if (method === "sendMessage") calls.push(data);
  });
  return calls;
}
test("private access, onboarding and ordinary text", async () => {
  assert.deepEqual(await run(22, "/love hey", null, "group"), []);
  assert.match((await run(33, "/id"))[0].text, /33/);
  for (const result of [
    await run(33, "/love hi"),
    await run(33, "", "send:hug"),
    await run(22, "hello"),
    await run(22, "/love hi", null, "private", {}),
  ])
    assert.deepEqual(
      result.map((x) => x.chat_id),
      [String(result[0].chat_id === "33" ? 33 : 22)],
    );
});
test("private letters and two-way messages", async () => {
  assert.match((await run(22, "", "letter:3"))[0].text, /علیِ تو/);
  assert.equal((await run(11, "/love عزیزم"))[0].chat_id, "22");
  assert.equal((await run(22, "", "send:hug"))[0].chat_id, "11");
});
test("preview before sharing dates and questions", async () => {
  for (const cmd of ["date", "ask"]) {
    const [preview] = await run(22, "", cmd);
    const [[share], [again]] = preview.reply_markup.inline_keyboard;
    assert.equal(preview.chat_id, "22");
    assert.notEqual(
      (await run(22, "", again.callback_data))[0].text,
      preview.text,
    );
    const [sent] = await run(22, "", share.callback_data);
    assert.equal(sent.chat_id, "11");
    assert.ok(sent.text.includes(preview.text));
  }
});

test("webhook rejects missing credentials and incorrect secrets", async () => {
  const { POST } = await import("../app/api/telegram/route.js");
  const req = (secret) =>
    new Request("https://example.test/api/telegram", {
      method: "POST",
      headers: { "x-telegram-bot-api-secret-token": secret },
      body: '{"update_id":42}',
    });
  delete process.env.TELEGRAM_BOT_TOKEN;
  assert.equal((await POST(req(""))).status, 503);
  process.env.TELEGRAM_BOT_TOKEN = "test";
  process.env.TELEGRAM_WEBHOOK_SECRET = "test-secret";
  assert.equal((await POST(req("bad"))).status, 403);
  assert.equal((await POST(req("test-secret"))).status, 200);
});
