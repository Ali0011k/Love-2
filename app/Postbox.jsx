"use client";
import { useRef, useState } from "react";
import { MailHeart, Send, X } from "lucide-react";
import { letters } from "./letters.mjs";

export default function Postbox() {
  const box = useRef(null);
  const [picked, pick] = useState(null);
  const username = process.env.NEXT_PUBLIC_TELEGRAM_BOT?.replace(/^@/, "");
  return (
    <>
      <button className="openBox" onClick={() => box.current.showModal()}>
        <MailHeart /> صندوقِ دوتایی‌مون
      </button>
      <dialog ref={box} aria-labelledby="box-title" onClose={() => pick(null)}>
        <button
          className="closeBox"
          aria-label="بستن"
          onClick={() => box.current.close()}
        >
          <X />
        </button>
        <h2 id="box-title">صندوقِ دوتایی‌مون</h2>
        {picked === null ? (
          <>
            <p>امروز دلت چی می‌خواد؟ یه پاکت رو باز کن.</p>
            <div className="envelopes">
              {letters.map(([emoji, title], i) => (
                <button key={title} onClick={() => pick(i)}>
                  <span>{emoji}</span>
                  {title}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="note" aria-live="polite">
            <span>{letters[picked][0]}</span>
            <p>{letters[picked][2]}</p>
            <button className="openBox" onClick={() => pick(null)}>
              یه نامه‌ی دیگه
            </button>
          </div>
        )}
        {username && (
          <a
            className="toBot"
            href={"https://t.me/" + username + "?start=hana"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send size={18} />
            بریم تو تلگرام
          </a>
        )}
      </dialog>
    </>
  );
}
