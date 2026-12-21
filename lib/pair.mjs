import {
  createCipheriv,
  createDecipheriv,
  hkdfSync,
  randomBytes,
} from "node:crypto";

function key(secret) {
  return hkdfSync("sha256", secret, "", "hana-telegram-pair-v1", 32);
}

export function sealPair(secret, ali, hana) {
  if (
    ![ali, hana].every((id) => Number.isSafeInteger(id) && id > 0) ||
    ali === hana
  )
    throw Error("Invalid pair");
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(secret), iv);
  const body = Buffer.concat([
    cipher.update(JSON.stringify([ali, hana])),
    cipher.final(),
  ]);
  return Buffer.concat([iv, body, cipher.getAuthTag()]).toString("base64url");
}

export function openPair(secret, value) {
  const bytes = Buffer.from(value, "base64url");
  const cipher = createDecipheriv(
    "aes-256-gcm",
    key(secret),
    bytes.subarray(0, 12),
  );
  cipher.setAuthTag(bytes.subarray(-16));
  const [ali, hana] = JSON.parse(
    Buffer.concat([
      cipher.update(bytes.subarray(12, -16)),
      cipher.final(),
    ]).toString(),
  );
  return { ALI_CHAT_ID: String(ali), HANA_CHAT_ID: String(hana) };
}
