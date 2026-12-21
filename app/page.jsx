"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import {
  Heart,
  Mail,
  Music2,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import Bunny from "./Bunny";
import Postbox from "./Postbox";

const pages = [
  [
    "هانای من",
    "کاش الان می‌شد بشینم روبه‌روت و اینا رو خودم برات بخونم. تا اون موقع، این چند خط مال توئه.",
    "نامه‌مو باز کن",
  ],
  [
    "هانا جان، ببخش",
    "بابت اینکه ناراحتت کردم واقعاً متأسفم. دلم می‌خواد بدونم چی بیشتر از همه دلت رو شکست. هر وقت خودت خواستی برام بگو. این بار می‌خوام تا آخرش گوش بدم، حتی اگه شنیدنش برام سخت باشه.",
    "یه حرف دیگه هم دارم",
  ],
  [
    "حواسم بهته",
    "می‌دونی دلم برای چی تنگ شده؟ برای شنیدن ریزِ روزت. اینکه امروز توی باشگاه چی کار کردی، اون کدی که نوشتی بالاخره کار کرد یا نه، یا چرا از بین اون همه عکسِ یه فنجون قهوه، اون یکی رو بیشتر دوست داشتی.",
    "بقیه‌ش رو بخون",
  ],
  [
    "یه قرار کوچیک",
    "می‌خوام خودم بیشتر سراغت رو بگیرم. اگه گفتم «بعداً زنگ می‌زنم»، یه ساعت مشخص بگم و همون موقع زنگ بزنم. دلم نمی‌خواد منتظر بمونی و هی صفحه‌ی گوشیت رو روشن کنی.",
    "و حرف آخرم",
  ],
  [
    "دوستت دارم",
    "هانا، لازم نیست همین الان چیزی بگی. هر وقت دلت خواست همدیگه رو ببینیم، من دوست دارم بریم یه کافه با یه میز کنار پنجره. قهوه با من، انتخاب کافه با تو. یه شاخه گل صورتی هم طلبت.‎",
    "از اول بخون",
  ],
];
function Music() {
  const [on, set] = useState(false);
  const ctx = useRef(null);
  useEffect(
    () => () => {
      ctx.current?.close();
    },
    [],
  );
  function toggle() {
    if (on) {
      ctx.current.close();
      ctx.current = null;
      set(false);
      return;
    }
    const ac = (ctx.current = new AudioContext());
    const buffer = ac.createBuffer(1, ac.sampleRate * 16, ac.sampleRate),
      data = buffer.getChannelData(0);
    function tone(n, t, v) {
      for (let i = 0; i < ac.sampleRate * 3; i++) {
        const s = i / ac.sampleRate,
          phase = 2 * Math.PI * 440 * 2 ** ((n - 69) / 12) * s;
        data[(Math.round(t * ac.sampleRate) + i) % data.length] +=
          v *
          Math.min(1, s * 30) *
          Math.exp(-2 * s) *
          (Math.sin(phase) + 0.2 * Math.sin(phase * 2));
      }
    }
    [48, 43, 45, 41, 48, 40, 41, 43].forEach((n, i) => {
      tone(n, i * 2, 0.085);
      tone(n + 7, i * 2 + 0.5, 0.06);
    });
    [
      76, 79, 83, 84, 83, 79, 74, 0, 72, 76, 79, 81, 79, 76, 72, 0, 76, 79, 84,
      88, 86, 83, 79, 0, 81, 79, 76, 72, 74, 79, 71, 0,
    ].forEach((n, i) => n && tone(n, 0.5 * i, 0.09));
    const src = ac.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(ac.destination);
    src.start();
    set(true);
  }
  return (
    <button className="music" onClick={toggle} aria-pressed={on}>
      {on ? <Pause size={18} /> : <Music2 size={18} />}
      {on ? "قطع موزیک" : "پخش موزیک"}
    </button>
  );
}
function Garden() {
  return (
    <div className="garden" aria-hidden>
      {Array.from({ length: 29 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37) % 99) + "%",
            top: ((i * 61) % 92) + "%",
            animationDelay: -i * 0.37 + "s",
          }}
        />
      ))}
      <div className="hill" />
      <div className="hill right" />
      {[2, 7, 13, 18, 24, 76, 81, 87, 93, 98].map((x, i) => (
        <svg
          key={x}
          viewBox="0 0 90 140"
          style={{
            left: x + "%",
            bottom: -(((i * 7) % 6) + 1) + "%",
            width: ((i * 13) % 5) + 5 + "vw",
            animationDelay: -i * 0.6 + "s",
          }}
        >
          <path
            d="M47 140Q55 80 37 40M48 107Q7 98 6 69Q33 67 48 107M49 120Q52 81 87 79Q83 106 49 120"
            stroke="#799567"
            strokeWidth="3"
            fill="#bdd791"
          />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse
              key={a}
              cx="39"
              cy="19"
              rx="12"
              ry="18"
              transform={"rotate(" + a + " 39 39)"}
              fill={i % 3 === 1 ? "#ff8ba6" : "#fffdf4"}
            />
          ))}
          <circle cx="39" cy="39" r="13" fill="#ffce5c" />
        </svg>
      ))}
    </div>
  );
}
export default function Home() {
  const [index, show] = useState(0),
    [pop, burst] = useState(0);
  const [title, body, label] = pages[index];
  function move(n) {
    show((n + pages.length) % pages.length);
    burst((p) => p + 1);
  }
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Garden />
        <header>
          <span dir="ltr">
            For Hana <Heart />
          </span>
          <Music />
        </header>
        <section>
          <div className="copy">
            <AnimatePresence mode="wait">
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.26 }}
              >
                <h1 className={index ? "small" : ""}>
                  {title}
                  <svg viewBox="0 0 250 22">
                    <path d="M6 17 Q100 -4 244 12M40 20 Q105 9 178 16" />
                  </svg>
                </h1>
                <p>{body}</p>
                {index === 4 && <strong>علیِ تو ♡</strong>}
                {index === 4 && <Postbox />}
                <button
                  className={index === 4 ? "again" : "cta"}
                  onClick={() => move(index + 1)}
                >
                  {index === 0 ? (
                    <Mail />
                  ) : index === 4 ? (
                    <RotateCcw />
                  ) : (
                    <Heart />
                  )}
                  {label}
                </button>
              </motion.article>
            </AnimatePresence>
          </div>
          <button
            className="bunny"
            aria-label="یه بغل برای خرگوش"
            onClick={() => burst((p) => p + 1)}
          >
            <Bunny />
            {[0, 1, 2, 3].map((i) => (
              <Heart key={i} className={"float f" + i} />
            ))}
            {pop > 0 && (
              <div key={pop}>
                {Array.from({ length: 14 }, (_, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{
                      scale: [0, 1.3, 1],
                      opacity: [1, 1, 0],
                      x: Math.cos(i * 0.45) * 165,
                      y: Math.sin(i * 0.45) * 150 - 130,
                      rotate: i * 35,
                    }}
                    transition={{ duration: 1.55, delay: i * 0.022 }}
                  >
                    <Heart fill="currentColor" />
                  </motion.span>
                ))}
              </div>
            )}
          </button>
        </section>
        <nav aria-label="برگ‌های نامه">
          <button aria-label="قبلی" onClick={() => move(index - 1)}>
            <ChevronRight />
          </button>
          {pages.map(([name], i) => (
            <button
              key={i}
              aria-label={name}
              aria-current={i === index}
              onClick={() => move(i)}
            >
              {i === index && <Heart fill="currentColor" size={18} />}
            </button>
          ))}
          <button aria-label="بعدی" onClick={() => move(index + 1)}>
            <ChevronLeft />
          </button>
        </nav>
      </main>
    </MotionConfig>
  );
}
