import { test } from "node:test";
import assert from "node:assert/strict";
import { register } from "../scripts/pairing.mjs";
import { openPair } from "../lib/pair.mjs";
test("pairing ignores public starts, groups, repeated roles and account reuse", async () => {
  const secret = "test".repeat(12),
    origin = "https://example.test";
  let url = "",
    offset = 0;
  const codes = [];
  const log = (line) => {
    if (line.includes("?start=")) codes.push(line.split("?start=")[1]);
  };
  const start = (id, code, type = "private") => ({
    update_id: offset++,
    message: { chat: { id, type }, from: { id }, text: "/start " + code },
  });
  const api = async (method, data) => {
    if (method === "getWebhookInfo") return { url };
    if (method === "setWebhook") {
      url = data.url;
      return true;
    }
    assert.equal(method, "getUpdates");
    assert.equal(data.offset, offset);
    const [a, h] = codes;
    if (!offset)
      return [
        start(9, "hana"),
        start(10, h, "group"),
        start(22, h),
        start(33, h),
        start(22, a),
      ];
    return [start(11, a)];
  };
  const options = { api, origin, secret, username: "testbot", log };
  await register(options);
  const pair = new URL(url).searchParams.get("pair");
  assert.deepEqual(openPair(secret, pair), {
    ALI_CHAT_ID: "11",
    HANA_CHAT_ID: "22",
  });
  assert.throws(() => openPair("different", pair));
  assert.throws(() => openPair(secret, "abc" + pair));
  await register(options);
  assert.equal(codes.length, 2);
  await assert.rejects(
    register({ ...options, origin: "https://another.test" }),
  );
});
