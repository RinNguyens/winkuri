"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* ---------- Màu: bấm ô để chép mã màu của giao diện đang xem ---------- */
export type Swatch = { k: string; v: string; label: string; use: string; aria: string; light: string; dark: string; ratio?: [string, string] };

export function Swatches({ items, copied }: { items: Swatch[]; copied: string }) {
  const [cp, setCp] = useState(-1);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = (i: number) => {
    // Đọc giao diện ngay lúc bấm để mã chép khớp với mã đang hiện.
    const s = items[i], dark = document.documentElement.classList.contains("dark");
    try { navigator.clipboard?.writeText(dark ? s.dark : s.light).catch(() => {}); } catch {}
    setCp(i);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCp(-1), 1400);
  };
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((s, i) => (
        <button key={s.k} type="button" className="ds-sw" data-sfx="ding" onClick={() => copy(i)} aria-label={s.aria}>
          <span className="relative block h-24 shadow-[inset_0_-1px_0_var(--w-line)]" style={{ background: `var(${s.v})` }}>
            {s.ratio && (
              <span className="absolute top-2.5 right-2.5 inline-flex h-6 items-center rounded-full bg-surf px-[9px] text-[11.5px] font-extrabold text-ink shadow-line">
                <span className="dark:hidden">{s.ratio[0]}</span>
                <span className="hidden dark:inline">{s.ratio[1]}</span>
              </span>
            )}
            <span
              aria-hidden="true"
              className={cn("absolute bottom-2.5 left-3 h-6 items-center rounded-full bg-btn px-2.5 text-[11.5px] font-extrabold text-btn-ink", cp === i ? "inline-flex" : "hidden")}
            >
              {copied}
            </span>
          </span>
          <span className="block px-3.5 pt-3 pb-3.5">
            <span className="block text-[14.5px] font-extrabold text-ink">{s.label}</span>
            <code className="mt-0.5 block font-mono text-xs font-medium text-ink2">
              --pk-{s.k} · <span className="dark:hidden">{s.light}</span><span className="hidden dark:inline">{s.dark}</span>
            </code>
            <span className="mt-1.5 block text-[12.5px] leading-[1.4] font-semibold text-ink2">{s.use}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

/* ---------- Chữ: gõ một câu, xem ở mọi cỡ ---------- */
export type TypeRow = { name: string; spec: string; cls: string };

export function TypeTester({ rows, fallback, label, placeholder }: { rows: TypeRow[]; fallback: string; label: string; placeholder: string }) {
  const [ty, setTy] = useState("");
  const text = ty.trim() || fallback;
  return (
    <>
      <label className="block">
        <span className="sr-only">{label}</span>
        <input className="ds-type" data-systype type="text" value={ty} onChange={(e) => setTy(e.target.value)} placeholder={placeholder} />
      </label>
      <div className="mt-2.5">
        {rows.map((r) => (
          <div key={r.name} className="grid-cols-1 grid items-baseline gap-1 border-b border-line py-[13px] md:grid-cols-[180px_minmax(0,1fr)] md:gap-5">
            <span>
              <span className="block text-sm font-extrabold text-ink">{r.name}</span>
              <code className="font-mono text-[11.5px] font-medium text-ink2">{r.spec}</code>
            </span>
            <span className={cn("overflow-hidden text-ellipsis whitespace-nowrap text-ink", r.cls)}>{text}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------- Công tắc lò xo ---------- */
function Toggle({ on, onClick, className, label }: { on: boolean; onClick: () => void; className: string; label?: string }) {
  return (
    <button type="button" className={cn("ds-tog", className)} role="switch" aria-checked={on} aria-label={label} onClick={onClick}>
      <span style={{ left: on ? 22 : 3 }} />
    </button>
  );
}

export function Switches({ labels }: { labels: string[] }) {
  const [tg, setTg] = useState([true, true, false]);
  return (
    <div className="flex flex-col gap-3.5">
      {labels.map((l, i) => (
        <span key={l} className="inline-flex items-center gap-2.5 text-sm font-extrabold text-ink">
          <Toggle on={tg[i]} label={l} className={tg[i] ? "bg-brand" : "bg-line"} onClick={() => setTg((g) => g.map((v, j) => (j === i ? !v : v)))} />
          {l}
        </span>
      ))}
    </div>
  );
}

/* ---------- Tab và thẻ nhân vật ---------- */
export type CharTab = { tab: string; img: string; alt: string; name: string; sub: string; tag: string };

export function TabsCard({ tabs }: { tabs: CharTab[] }) {
  const [tb, setTb] = useState(0);
  const c = tabs[tb];
  return (
    <>
      <div className="mb-4 inline-flex max-w-full flex-wrap gap-1 rounded-full bg-sunk p-1">
        {tabs.map((x, i) => (
          <button key={x.tab} type="button" className="ds-tab" onClick={() => setTb(i)} aria-pressed={tb === i}>
            {x.tab}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-4 rounded-[22px] bg-surf p-4 shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)]">
        <span className="grid size-[92px] flex-none place-items-center rounded-2xl bg-bg2">
          <img loading="lazy" decoding="async" src={c.img} alt={c.alt} className="size-20" />
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[22px] leading-[1.1] font-extrabold text-ink">{c.name}</span>
          <span className="mt-1 block text-[13.5px] font-semibold text-ink2">{c.sub}</span>
          <span className="mt-2.5 flex gap-1.5">
            <span className="inline-flex h-6 items-center rounded-full bg-sunk px-2.5 text-[11.5px] font-extrabold text-ink2">{c.tag}</span>
          </span>
        </span>
      </div>
    </>
  );
}

/* ---------- Chuyển động: bốn thẻ phát lại, công tắc tạm dừng ---------- */
export type Motion = { an: string; name: string; spec: string; use: string; img: string; dur: string };

export function MotionBody({ items, curves, title, body, toggle }: { items: Motion[]; curves: React.ReactNode; title: string; body: string; toggle: string }) {
  const [rm, setRm] = useState(false);
  return (
    <>
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {items.map((m) => (
          <div key={m.an} className="rounded-3xl bg-surf p-[18px] shadow-line">
            <div className="grid h-[130px] place-items-center rounded-[18px] bg-bg2">
              <img
                data-mo
                src={m.img}
                alt=""
                className="size-[clamp(64px,18vw,88px)]"
                style={{ animation: `${m.an} ${m.dur} ease-in-out infinite`, animationPlayState: rm ? "paused" : "running" }}
              />
            </div>
            <p className="mt-3.5 mb-0 font-display text-[17px] font-extrabold text-ink">{m.name}</p>
            <code className="font-mono text-[11.5px] font-medium text-ink2">{m.an} · {m.spec}</code>
            <p className="mt-1 mb-0 text-[13px] leading-[1.45] font-semibold text-ink2">{m.use}</p>
          </div>
        ))}
      </div>
      <div className="grid-cols-1 mt-3.5 grid gap-3.5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        {curves}
        <div className="flex flex-col justify-between gap-[18px] rounded-[28px] bg-btn p-[26px] text-btn-ink">
          <div>
            <p className="m-0 font-display text-2xl leading-[1.2] font-extrabold">{title}</p>
            <p className="mt-2 mb-0 text-[14.5px] leading-[1.55] font-semibold opacity-80">{body}</p>
          </div>
          <span className="inline-flex items-center gap-3 text-sm font-extrabold">
            <Toggle on={rm} label={toggle} className={rm ? "bg-brand" : "bg-white/25 dark:bg-black/25"} onClick={() => setRm((v) => !v)} />
            {toggle}
          </span>
        </div>
      </div>
    </>
  );
}

/* ---------- Bảng biểu cảm: chọn loài, bấm một mặt để xem lớn ---------- */
export type Expr = { id: string; label: string; hu: string; cat: string };

export function ExpressionSheet({ list, species, names }: { list: Expr[]; species: [string, string]; names: [string, string] }) {
  const [sp, setSp] = useState(0);
  const [ex, setEx] = useState(1);
  const big = useRef<HTMLImageElement>(null);
  const key = sp === 0 ? "hu" : "cat";
  const cur = list[ex];
  const pick = (i: number) => {
    setEx(i);
    // Mặt lớn nảy nhẹ khi đổi; khi người dùng chọn giảm chuyển động thì chỉ mờ dần hiện ra.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const el = big.current;
      if (!el?.animate) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.animate([{ opacity: 0.3 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
      else el.animate([{ transform: "scale(.8) rotate(-8deg)" }, { transform: "scale(1.06) rotate(3deg)", offset: 0.6 }, { transform: "none" }], { duration: 480, easing: "cubic-bezier(.3,1.4,.5,1)" });
    }));
  };
  return (
    <div className="grid-cols-1 grid gap-3.5 lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className="flex flex-col items-center gap-3.5 self-start rounded-[28px] bg-surf p-[26px] shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)] lg:sticky lg:top-5">
        <div className="inline-flex gap-1 rounded-full bg-sunk p-1">
          {species.map((s, i) => (
            <button key={s} type="button" className="ds-tab" onClick={() => setSp(i)} aria-pressed={sp === i}>
              {s}
            </button>
          ))}
        </div>
        <img loading="lazy" decoding="async" ref={big} className="ds-face size-[clamp(150px,40vw,200px)]" data-dsbig src={cur[key]} alt={`${names[sp]}, ${cur.label.toLowerCase()}`} />
        <span className="font-display text-[28px] leading-none font-extrabold text-ink">{cur.label}</span>
        <code className="rounded-xl bg-code px-3.5 py-[9px] font-mono text-[13px] font-medium text-ink shadow-line">
          expression=&quot;<span className="text-brand-text">{cur.id}</span>&quot;
        </code>
      </div>
      <div className="grid grid-cols-4 content-start gap-1 rounded-[28px] bg-surf p-[18px] shadow-line sm:grid-cols-5 md:grid-cols-7">
        {list.map((x, i) => (
          <button key={x.id} type="button" className="ds-x" onClick={() => pick(i)} aria-pressed={i === ex}>
            <img loading="lazy" decoding="async" src={x[key]} alt="" />
            <span className="text-center text-[11.5px] leading-[1.2] font-bold text-ink2">{x.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
