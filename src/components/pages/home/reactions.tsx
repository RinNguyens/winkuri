"use client";
import { useEffect, useRef, useState } from "react";
import type { Ev } from "./data";
import { play } from "@/lib/sfx";

export type ReactText = {
  eyebrow: string; title: string; lede: string; group: string; random: string; justNow: string; foot: string;
  chars: { name: string; tag: string }[];
};

const ic = (d: React.ReactNode) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
// Biểu tượng của bảy tình huống, cùng thứ tự với evs trong data.ts.
const ICONS = [
  ic(<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />),
  ic(<><path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0" /><path d="M3 3l18 18" /><circle cx="12" cy="19" r="1" /></>),
  ic(<path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M5 16c2 1.5 3.5 1.5 5 0s3.5-1.5 5 0 3.5 1.5 4 0M12 12V8M12 4.5v.5" />),
  ic(<><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>),
  ic(<><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" /></>),
  ic(<><path d="M7 17a5 5 0 1 1 1.2-9.9A6 6 0 0 1 19.5 9 4 4 0 0 1 18 17" /><path d="M12.5 13l-2 4h3l-2 4" /></>),
  ic(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>),
  ic(<><circle cx="6" cy="7" r="3" /><circle cx="6" cy="17" r="3" /><path d="M8.6 8.6 20 18M8.6 15.4 20 6" /></>),
  ic(<><path d="M7 4l2.5 2.5L12 3l2.5 3.5L17 4v4a5 5 0 0 1-10 0z" /><path d="M12 13v8M12 18c-2.2 0-4-1.2-5-3.2M12 20c1.8 0 3.4-1 4.4-2.6" /></>),
  ic(<><circle cx="12" cy="13" r="7" /><path d="M12 10v3l2 1.5M5 3 2.5 5.5M19 3l2.5 2.5" /></>),
  ic(<><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z" /><path d="M12 15.5s-3.2-1.9-3.2-4a1.8 1.8 0 0 1 3.2-1.1 1.8 1.8 0 0 1 3.2 1.1c0 2.1-3.2 4-3.2 4z" /></>),
  ic(<><path d="M10.5 8.5h7l-.4 2.6C16.2 17 11.5 21 4.5 21c4.2-2.4 5.6-6.6 6-12.5z" /><path d="M14 8.5c0-2.3 1.2-3.9 3.4-4.8" /></>),
  ic(<><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8 20l2-4M16 20l-2-4M7 9h5M7 12h8" /></>),
];
const SHUF = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
  </svg>
);
const PERIOD = 4600;

/** "Một chuyện, năm tính nết": cùng một tin nhắn, năm nhân vật ở năm nét vẽ phản ứng theo nết riêng. Ô thứ năm đổi bộ Phong cách theo tình huống. */
export function Reactions({ L, evs }: { L: ReactText; evs: Ev[] }) {
  const [ev, setEv] = useState(0);
  const [auto, setAuto] = useState(true);
  const [pop, setPop] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const reduceRef = useRef(false);
  // Lần đổi tình huống này do người xem bấm (to) hay tự chạy (nhỏ, và chỉ khi khung đang trong màn hình).
  const byUser = useRef(false);

  const pickEv = (i: number) => { byUser.current = true; setAuto(false); setEv(i); setPop((p) => p + 1); };
  const evRand = () => {
    let i = ev;
    while (i === ev) i = Math.floor(Math.random() * evs.length);
    pickEv(i);
  };

  // Tự đổi tình huống mỗi 4,6 giây cho tới khi người xem chọn một cái.
  useEffect(() => {
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceRef.current) { setAuto(false); return; }
    setPop((p) => p + 1);
  }, []);
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      setEv((e) => (e + 1) % evs.length);
      setPop((p) => p + 1);
    }, PERIOD);
    return () => clearInterval(id);
  }, [auto, evs.length]);

  // Mỗi lần đổi: mặt nảy lên, bong bóng bật ra, thông báo trượt xuống, thanh thời gian chạy lại.
  useEffect(() => {
    if (!pop) return;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => {
      const st = stageRef.current;
      if (!st || !st.animate) return;
      // Tiếng: thông báo "ting tong", rồi mỗi bong bóng bật ra một tiếng "póc" đúng nhịp hoạt cảnh.
      const user = byUser.current;
      byUser.current = false;
      const r = st.getBoundingClientRect();
      if (user || (r.bottom > 0 && r.top < innerHeight)) {
        const v = user ? 1 : 0.45;
        play("notify", { vol: v });
        st.querySelectorAll(".hm-rx-say").forEach((_, k) => setTimeout(() => play("pop", { vol: v * 0.7, pitch: 1 + k * 0.1 }), 160 + k * 90 + 180));
      }
      // Giảm chuyển động: không nảy, không bật, không trượt; bong bóng và thông báo mới chỉ mờ dần hiện ra.
      if (reduceRef.current) {
        st.querySelectorAll<HTMLElement>(".hm-rx-say, .hm-rx-note").forEach((el) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" }));
        return;
      }
      const spring = "cubic-bezier(.3,1.5,.5,1)";
      st.querySelectorAll<HTMLElement>(".hm-rx-face").forEach((el, k) => el.animate([{ transform: "translateY(16px) scale(.84)" }, { transform: "translateY(-8px) scale(1.06)", offset: 0.6 }, { transform: "none" }], { duration: 560, delay: k * 90, easing: spring, fill: "backwards" }));
      st.querySelectorAll<HTMLElement>(".hm-rx-say").forEach((el, k) => el.animate([{ transform: "scale(.3)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, delay: 160 + k * 90, easing: spring, fill: "backwards" }));
      st.querySelectorAll<HTMLElement>(".hm-rx-note").forEach((el) => el.animate([{ transform: "translateY(-14px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.9,.3,1)" }));
      barRef.current?.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: PERIOD, easing: "linear", fill: "forwards" });
    }); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [pop]);

  const E = evs[ev];
  return (
    <section className="border-t border-line bg-bg2">
      <div className="mx-auto max-w-[1236px] px-5 pt-[clamp(64px,8vw,100px)] pb-[clamp(56px,7vw,90px)] sm:px-7">
        <div className="flex flex-col items-center gap-3.5 text-center">
          <span className="text-[13px] font-extrabold text-brand-text">{L.eyebrow}</span>
          <h2 className="m-0 font-display text-[clamp(34px,5vw,52px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-ink">{L.title}</h2>
          <p className="m-0 max-w-[600px] text-[17px] leading-[1.6] font-semibold text-ink2">{L.lede}</p>
        </div>
        <div role="group" aria-label={L.group} className="mx-auto mt-9 flex max-w-[880px] flex-wrap justify-center gap-2">
          {evs.map((e, i) => (
            <button key={i} type="button" data-sfx="none" className="hm-chip" onClick={() => pickEv(i)} aria-pressed={i === ev}>{ICONS[i]}{e.chip}</button>
          ))}
          <button type="button" data-sfx="none" className="hm-chip hm-shuf" onClick={evRand}>{SHUF}{L.random}</button>
        </div>
        {/* Năm ô: điện thoại 2 cột (ô cuối nằm giữa), máy tính bảng 3 + 2 ở giữa, màn rộng 5 cột. */}
        <div ref={stageRef} className="relative mt-[30px] overflow-hidden rounded-[36px] bg-surf px-4 pt-[34px] pb-11 shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)] sm:px-8">
          <div className="hm-rx-note mx-auto flex w-fit max-w-full items-center gap-3.5 rounded-[22px] bg-bg2 py-3 pr-[22px] pl-3 shadow-line">
            <span className="relative size-11 flex-none rounded-[14px] bg-brand text-white">
              {ICONS.map((icon, i) => (
                <span key={i} className="absolute inset-0 grid place-items-center transition-opacity duration-[250ms]" style={{ opacity: i === ev ? 1 : 0 }}>{icon}</span>
              ))}
            </span>
            <span className="flex flex-col gap-[3px] text-left">
              <span className="text-xs font-bold text-ink2"><span>{E.who}</span> · <span>{L.justNow}</span></span>
              <span className="text-lg leading-[1.25] font-extrabold text-ink">{E.msg}</span>
            </span>
          </div>
          <div className="mt-[26px] grid grid-cols-2 gap-x-4 gap-y-8 max-md:[&>*:last-child]:col-span-2 md:grid-cols-6 md:gap-4 md:[&>*]:col-span-2 md:[&>*:nth-child(4)]:col-start-2 xl:grid-cols-5 xl:[&>*]:col-span-1 xl:[&>*:nth-child(4)]:col-start-auto">
            {E.r.map((r, j) => (
              <figure key={j} className="hm-rx m-0 flex flex-col items-center text-center">
                <div className="flex h-[76px] items-end justify-center"><span className="hm-rx-say" aria-live="polite">{r.say}</span></div>
                <div className="relative isolate mt-3.5 w-[190px] max-w-full">
                  <img loading="lazy" decoding="async" className="hm-rx-face" src={r.src} alt={`${r.tag ? r.name : L.chars[j].name}, ${r.ex.toLowerCase()}`} />
                  <span aria-hidden="true" className="absolute inset-x-[34px] -bottom-1.5 -z-10 h-3.5 rounded-[50%] bg-ink opacity-[.07]" />
                </div>
                <figcaption className="mt-4 flex flex-col items-center gap-[7px]">
                  <span className="font-display text-[22px] leading-none font-extrabold tracking-[-0.01em] text-ink">{r.tag ? r.name : L.chars[j].name}</span>
                  <span className="inline-flex flex-wrap items-center justify-center gap-2 text-[12.5px] font-bold text-ink2">
                    <span className="inline-flex h-6 items-center rounded-full bg-sunk px-2.5">{r.tag ?? L.chars[j].tag}</span>
                    <span className="font-mono text-xs font-medium">{r.ex}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-sunk transition-opacity duration-300" style={{ opacity: auto ? 1 : 0 }}>
            <span ref={barRef} className="block h-full origin-left bg-brand" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
        <p className="mt-[18px] mb-0 text-center text-[13.5px] font-semibold text-ink2">{L.foot}</p>
      </div>
    </section>
  );
}
