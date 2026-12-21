import { letters } from "../app/letters.mjs";

const dates = [
  "بریم یه کافه و هر کدوم از یه لحظه‌ی قرارمون عکس بگیریم؟ آخرش عکسامونو به هم نشون بدیم. 📸",
  "یه پیاده‌روی با یه پلی‌لیست دونفره؟ سه تا آهنگ تو انتخاب کن، سه تا من. 🎧",
  "یه قرار نقاشی؟ ده دقیقه وقت داریم همدیگه رو بکشیم، پاک‌کن هم ممنوع! 🎨",
  "امشب هر کدوم یه نوشیدنی درست کنیم و با تماس تصویری بریم کافه‌ی خودمون؟ ☕",
  "بریم یه جایی که هیچ‌کدوممون تا حالا نرفتیم و یه چیز تازه سفارش بدیم؟ 🍓",
];
const questions = [
  "کدوم لحظه‌ی ساده‌مون رو دلت می‌خواد دوباره زندگی کنیم؟",
  "اگه فردا صبح با هم بیدار بشیم و هیچ کاری نداشته باشیم، اول چی کار کنیم؟",
  "آخرین بار کی با یه کار کوچیکم لبخند زدی؟",
  "وقتی خسته‌ای، از کجا بفهمم به خلوت احتیاج داری یا به بغل؟",
  "کدوم آهنگ رو می‌ذاری روی فیلم یه روز معمولی‌مون؟",
  "یه چیزی که دلت می‌خواد امسال با هم یاد بگیریم چیه؟",
  "این هفته چطور می‌تونم یه کم روزت رو آسون‌تر کنم؟",
];
const signals = {
  hug: "دلم یه بغل طولانی می‌خواد. 🫂",
  listen: "هروقت فرصت داشتی، دلم می‌خواد فقط به حرفام گوش بدی. 🌷",
  miss: "بین این همه کار یه لحظه یاد تو افتادم. گفتم بدونی. 💗",
  back: "یه بغل از اینجا تا پیشت فرستادم. 🐰",
  yes: "منم دلم این قرار رو می‌خواد! بیا ساعتش رو با هم بچینیم. 💞",
};
const key = (text, callback_data) => ({ text, callback_data });
const home = [key("🐰 برگشت به صندوق", "home")];
const indexOf = (choices, last) => {
  const i = Math.floor(Math.random() * (choices.length - (last >= 0 ? 1 : 0)));
  return last >= 0 && i >= last ? i + 1 : i;
};

export async function telegram(token, method, data) {
  const response = await fetch(
    "https://api.telegram.org/bot" + token + "/" + method,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(method === "getUpdates" ? 30000 : 15000),
    },
  );
  const result = await response.json();
  if (!result.ok)
    throw new Error("Telegram " + method + " failed (" + response.status + ")");
  return result.result;
}

export async function handle(update, env, api) {
  const cb = update.callback_query;
  const message = cb ? cb.message : update.message;
  const id = String((cb || message)?.from?.id);
  if (message?.chat?.type !== "private" || String(message.chat.id) !== id)
    return;
  const send = (chat_id, text, inline_keyboard = []) =>
    api("sendMessage", { chat_id, text, reply_markup: { inline_keyboard } });
  const reply = (text, ...rows) => send(id, text, rows);
  const input = message.text?.trim() || "";
  if (!cb && input === "/id") return reply("شناسه‌ی عددی تو 👇\n" + id);
  const { ALI_CHAT_ID: ali, HANA_CHAT_ID: hana } = env;
  if (!ali || !hana || ali === hana || ![ali, hana].includes(id))
    return reply("این صندوق فقط برای علی و هاناست. 🐰");
  const isHana = id === hana;
  const [name, other, recipient] = isHana
    ? ["هانا", "علی", ali]
    : ["علی", "هانا", hana];
  const action = cb?.data || "";
  if (cb)
    await api("answerCallbackQuery", { callback_query_id: cb.id }).catch(
      () => {},
    );
  async function deliver(text, buttons) {
    try {
      await send(recipient, "💌 از طرف " + name + "\n\n" + text, [
        buttons,
        home,
      ]);
    } catch {
      return reply(
        "ارسال رو نتونستم تأیید کنم. مطمئن شو " +
          other +
          " هم ربات رو استارت کرده.",
        home,
      );
    }
    return reply("برای " + other + " فرستادمش. 🐰", home);
  }
  if (!cb && /^\/love(?:\s|$)/.test(input)) {
    const note = input.slice(5).trim();
    if (!note || note.length > 3500)
      return reply("بعد از /love یه متن تا ۳۵۰۰ کاراکتر بنویس.", home);
    return deliver(note, [key("یه بغل بفرست 🫂", "send:back")]);
  }
  if (isHana && action === "letters")
    return reply(
      "هر کدوم رو که دلت خواست باز کن. انتخابت پیش خودت می‌مونه. 🌸",
      ...letters.map(([emoji, title], i) => [
        key(emoji + " " + title, "letter:" + i),
      ]),
      home,
    );
  const [cmd, arg] = action.split(":");
  if (isHana && cmd === "letter" && /^\d$/.test(arg) && letters[arg])
    return reply(
      "💌 هانای من\n\n" + letters[arg][2] + "\n\nعلیِ تو ♡",
      [key("پاکت بعدی", "letters")],
      home,
    );
  if (action === "signals")
    return reply(
      "کدوم رو برای " + other + " بفرستم؟ با لمس هر کدوم همون پیام می‌ره.",
      ...["hug", "listen", "miss"].map((k) => [key(signals[k], "send:" + k)]),
      home,
    );
  if (cmd === "send" && Object.hasOwn(signals, arg))
    return deliver(signals[arg], [key("یه بغل بفرست 🫂", "send:back")]);
  if (cmd === "date" || cmd === "ask") {
    const date = cmd === "date";
    const choices = date ? dates : questions;
    const i = indexOf(choices, arg === undefined ? -1 : Number(arg));
    return reply(
      choices[i],
      [key("برای " + other + " بفرست 💌", "share" + cmd + ":" + i)],
      [key("یکی دیگه 🎲", cmd + ":" + i)],
      home,
    );
  }
  if (/^\d$/.test(arg) && cmd === "sharedate" && dates[arg])
    return deliver(dates[arg], [key("بگو منم پایه‌ام 💞", "send:yes")]);
  if (/^\d$/.test(arg) && cmd === "shareask" && questions[arg])
    return deliver(questions[arg] + "\n\nجوابت رو بعد از /love بنویس.", [
      key("یه بغل بفرست", "send:back"),
    ]);
  return reply(
    name +
      " جان، من همون خرگوشم که قلبه رو بغل کرده بود! 🐰\n\nبرای فرستادن دست‌خط خودت به " +
      other +
      " اول پیام بنویس /love و بعد حرف دلت رو بزن. بقیه‌ی نوشته‌هات رو نمی‌فرستم.",
    ...(isHana ? [[key("💌 نامه‌های علی", "letters")]] : []),
    [key("💗 یه اشاره به " + other, "signals")],
    [key("🎲 قرار شانسی", "date"), key("🌙 یه سؤال دوتایی", "ask")],
  );
}
