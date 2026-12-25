"use client";

import { useRef, useState } from "react";
import { ArrowUp, ChevronDown, Heart, MailOpen, X } from "lucide-react";
import Story from "./Story";
import Bunny from "./Bunny";

function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="cloud west" />
      <div className="cloud east" />
      <div className="cloud low" />
      <div className="cloud far" />
      {Array.from({ length: 28 }, (_, i) => (
        <i
          key={i}
          className={i % 3 ? "star" : "petal"}
          style={{
            left: `${(i % 2 ? 84 : 2) + (i * 7) % 11}%`,
            top: `${(i * 23 + 5) % 96}%`,
            animationDelay: `-${i * 0.79}s`,
          }}
        />
      ))}
    </div>
  );
}

function Cover({ open }) {
  const [bow, setBow] = useState(false);
  return (
    <section className="cover" id="top">
      <button
        className={bow ? "portrait bow" : "portrait"}
        aria-label="خرگوش گل رو تقدیم می‌کنه"
        onClick={() => setBow(true)}
        onAnimationEnd={(event) => {
          if (event.animationName === "offer") setBow(false);
        }}
      >
        <span className="cloud seat" />
        <Bunny />
        <Heart className="little-heart" fill="currentColor" aria-hidden />
      </button>
      <h1 tabIndex={-1}>هانا جان، ببخش منو</h1>
      <p>ناراحتت کردم و دلت رو شکستم. واقعاً ازت معذرت می‌خوام.</p>
      <button className="primary" onClick={open}>
        <MailOpen aria-hidden />
        نامه‌م رو بخون
      </button>
      <a className="scroll-link" href="#story">
        یه کم پایین‌تر، بازم حرف دارم
        <ChevronDown aria-hidden />
      </a>
    </section>
  );
}

function Letter({ dialog }) {
  return (
    <dialog ref={dialog} aria-labelledby="letter-title" className="paper">
      <button className="close" aria-label="بستن نامه" onClick={() => dialog.current.close()}>
        <X aria-hidden />
      </button>
      <Heart className="seal" fill="currentColor" aria-hidden />
      <h2 id="letter-title">هانای عزیزم،</h2>
      <p>
          چند بار این نامه رو از اول نوشتم. هر بار که می‌خواستم توضیح بدم چی
          توی سرم می‌گذشت، به این فکر کردم که تو اون لحظه چه حالی داشتی.
          کاش همون موقع این‌قدر به دلت فکر کرده بودم.
      </p>
      <p>
          من دلت رو شکستم، هانا. می‌دونم چقدر تلخه که از کسی که دوستش داری
          برنجی. از اینکه من باعث این ناراحتی شدم شرمنده‌م. حق داشتی ازم
          انتظار داشته باشی بیشتر مراقب حرف‌هام و رفتارم باشم.
      </p>
    </dialog>
  );
}

export default function Home() {
  const dialog = useRef(null);
  const open = () => dialog.current.showModal();

  return (
    <main>
      <Sky />
      <Cover open={open} />
      <Story />
      <section className="ending">
        <Heart fill="currentColor" aria-hidden />
        <h2>هانا، دوستت دارم.</h2>
        <div className="signature" dir="ltr">Ali ♡</div>
        <button className="primary" onClick={open}>
          <MailOpen aria-hidden />
          نامه‌م رو بخون
        </button>
        <a className="scroll-link" href="#top">
          <ArrowUp size={18} aria-hidden />
          برگردیم پیش خرگوش
        </a>
      </section>
      <Letter dialog={dialog} />
    </main>
  );
}
