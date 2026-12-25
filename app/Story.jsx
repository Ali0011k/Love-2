"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Camera, ChevronDown, Clock3, CodeXml, Ear, Heart,
  HeartHandshake, MessageCircle, Moon, Sparkles, Sun, Leaf,
} from "lucide-react";

const moments = [
  [Heart, "عشوه‌هات", "دلم برای اون لحظه تنگ شده که یه کم سرت رو کج می‌کنی و با یه لبخند ریز نگام می‌کنی. منم یادم می‌ره چی می‌خواستم بگم و تو از خنده می‌پرسی «چی شد علی؟»"],
  [CodeXml, "کدی که نوشتی", "دلم می‌خواد وقتی می‌گی «بالاخره درست شد»، ازت بپرسم چطوری درستش کردی. دوست دارم اون قسمت قصه رو هم بشنوم که سه بار برگشتی سر همون خط و آخرش فهمیدی مشکل از کجا بوده."],
  [Camera, "عکس‌های تو", "یه چیزی که توی عکس‌هات دوست دارم اینه که بعد از دیدنشون، خودم هم یه کم بیشتر به دوروبرم نگاه می‌کنم. شاید منم از کنار همون پنجره رد شده باشم و اصلاً حواسم به نورش نبوده باشه."],
];

const promises = [
  [Ear, "وقتی ازم دلخوری", "می‌ذارم حرفت تموم بشه. بعد بهت می‌گم از حرفت چی فهمیدم و ازت می‌پرسم درست شنیدم یا نه. اگه یه جای حرفت رو اشتباه فهمیده باشم، دوباره گوش می‌دم."],
  [Clock3, "وقتی خودم ناراحتم", "اگه حس کنم دارم تند حرف می‌زنم، مکث می‌کنم. بهت می‌گم چقدر وقت لازم دارم تا آروم بشم و خودم همون موقع برمی‌گردم سر حرفمون."],
  [MessageCircle, "وقتی یه قولی می‌دم", "اگه قرار شد زنگ بزنم، ساعتش رو باهات هماهنگ می‌کنم. اگه دیدم دیر می‌رسم، قبل از اینکه منتظر بمونی بهت خبر می‌دم."],
  [HeartHandshake, "وقتی اشتباه می‌کنم", "خودم برمی‌گردم به حرفی که زدم و می‌گم کجاش اشتباه بود. می‌خوام برای شنیدن یه «ببخشید» مجبور نشی دوباره همه‌چیز رو از اول برام تعریف کنی."],
];

const flowers = [
  ["برای صبح‌ها", "صبح که بیدارم می‌کنی"],
  ["برای خستگی‌هات", "اگه امروز همه‌ی توانت رو گذاشتی که فقط روزت رو تموم کنی، امیدوارم شب یه گوشه‌ی دنج برای خودت پیدا کنی و یه نفس راحت بکشی."],
  ["برای خنده‌ت", "یه وقتایی وسط حرف زدن خودت از چیزی که می‌خوای تعریف کنی خنده‌ت می‌گیره. من همون‌جا، قبل از اینکه بفهمم چی شده، خنده‌م می‌گیره."],
  ["برای آرزوهات", "دلم می‌خواد یه روز با شوق بهم بگی «یادته می‌گفتم دلم می‌خواد یه روز…؟» و بعدش خبر بدی که بالاخره شد."],
  ["برای خودت", "این یکی رو فقط برای هانا گرفتم. برای همون دختری که حتی وقتی ازم دلخوره، هنوز برام عزیزه."],
];

function Scene({ children, className = "", id }) {
  const reduced = useReducedMotion();
  return (
    <motion.section
      id={id}
      className={"scene " + className}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

function Bouquet() {
  const [picked, pick] = useState(2);
  return (
    <Scene className="garden">
      <h2>پنج شاخه گل برای تو</h2>
      <p>روی هر گل که بزنی، یه حرف کوچیک برات دارم.</p>
      <div className="bouquet">
        {flowers.map(([title], i) => (
          <button key={title} aria-label={title} aria-pressed={picked === i} onClick={() => pick(i)}>
            <svg viewBox="0 0 90 130" aria-hidden="true">
              <path d="M45 124V51" stroke="#719575" strokeWidth="5" />
              <path d="M45 105Q8 96 10 69Q43 73 45 105M45 95Q47 64 79 60Q78 88 45 95" fill="#91bc89" />
              <path d="M45 64Q6 41 45 4Q84 41 45 64" fill="#ffb5bb" />
              <path d="M45 64Q10 63 10 18Q44 25 45 64" fill="#ff9da6" />
              <path d="M45 64Q42 29 80 17Q79 63 45 64" fill="currentColor" />
            </svg>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div className="flower-message" key={picked}>
          <h3>{flowers[picked][0]}</h3>
          <p>{flowers[picked][1]}</p>
        </div>
      </div>
    </Scene>
  );
}

export default function Story() {
  return (
    <>
      <Scene id="story" className="thought">
        <Heart className="big-heart" fill="currentColor" aria-hidden />
        <h2>کاش همون لحظه مکث می‌کردم</h2>
        <p>یه چیزی هست که هی توی ذهنم تکرار می‌شه. اگه فقط چند ثانیه صبر کرده بودم و به این فکر می‌کردم که حرفم چطور به دل تو می‌شینه، شاید امروز این‌قدر ازم دلخور نبودی.</p>
        <p>اون چند ثانیه رو دیگه ندارم. الان می‌تونم ازت معذرت بخوام و دفعه‌ی بعد، قبل از اینکه حرفی بزنم که دلت رو بشکنه، همون‌جا مکث کنم.</p>
      </Scene>

      <Scene className="quiet">
        <Moon className="symbol" aria-hidden />
        <h2>شاید هنوز حرفی توی دلت مونده</h2>
        <p>گاهی آدم تازه وقتی تنها می‌شه، یادش میاد چی می‌خواسته بگه. شاید تو هم بعد از حرف‌هامون، توی ذهنت چند بار برگشتی به اون لحظه و جواب‌های دیگه‌ای به فکرت رسیده.</p>
      </Scene>

      <Scene className="memories">
        <Sparkles className="symbol" aria-hidden />
        <h2>دلم برای ریزِ روزت تنگ شده</h2>
        <p>یه وقتایی با یه «امروز چی کار کردی؟» شروع می‌شه و بعد می‌بینم چقدر حرف دارم که ازت بپرسم.</p>
        <div className="photos">
          {moments.map(([Icon, name, text]) => (
            <details key={name}>
              <summary>
                <Icon aria-hidden />
                {name}
                <ChevronDown size={18} aria-hidden />
              </summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </Scene>

      <Scene className="promises">
        <h2>می‌خوام چطوری جبران کنم؟</h2>
        <p>می‌خوام وقتی کنارمی، از رفتارم بفهمی که حرف‌هات برام مهمه. این چهار تا کار رو می‌تونم از همین حالا شروع کنم.</p>
        <div className="promise-list">
          {promises.map(([Icon, title, text]) => (
            <div key={title}>
              <Icon aria-hidden />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Scene>

      <Scene className="time">
        <Leaf className="symbol" aria-hidden />
        <h2>اگه هنوز دلت گرفته</h2>
        <p>شاید فردا حالت بهتر باشه و پس‌فردا با یه یادآوری کوچیک دوباره ناراحت بشی. اگه اون روز بهم گفتی هنوز ازم دلخوری، می‌خوام همون‌قدر با حوصله گوش بدم که امروز.</p>
        <p>تو می‌تونی هم دلت برام تنگ شده باشه، هم هنوز نخوای باهام حرف بزنی. من به هر دو حس احترام می‌ذارم.</p>
      </Scene>

      <Bouquet />

      <Scene className="wish">
        <Sun className="symbol" aria-hidden />
        <h2>یه روز، هر وقت خودت خواستی</h2>
        <p>دلم می‌خواد یه میز کنار پنجره پیدا کنیم. تو هر چی دلت خواست سفارش بدی و من یه کم صندلیم رو بکشم جلو که توی شلوغی کافه صدات رو خوب بشنوم.</p>
        <p>اگه اون روز خواستی حرف بزنیم، وقت داریم. اگه فقط دلت خواست کنار هم بشینیم و قهوه‌مون رو بخوریم، من همون‌جا کنارتم.</p>
      </Scene>
    </>
  );
}
