"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { makeZip } from "../library/zip";
import { play } from "@/lib/sfx";
import "./styles.css";

export type PackView = {
  id: string; name: string; vibe: string; fit: string; rim: boolean; dots: string[]; cover: string; use: string;
  faces: { src: string; kind: string; ex: string; alt: string }[];
};
type Labels = Record<
  "eyebrow" | "h1a" | "h1b" | "lead" | "pickStyle" | "pickName" | "cmpEyebrow" | "cmpTitle" | "cmpLead" | "exEyebrow" | "exTitle"
  | "pickPack" | "count" | "fit" | "palette" | "download" | "useEyebrow" | "useTitle" | "useLead" | "noteTitle" | "note",
  string
>;

const pad = (i: number) => String(i + 1).padStart(2, "0");
const slug = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "face";
const eyebrow = "text-[13px] font-extrabold text-brand-text";
const h2 = "mt-2.5 mb-0 font-display text-[clamp(34px,5vw,48px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-ink";
const card = "rounded-[32px] bg-surf shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)]";

export function StylesView({ L, names, hero, packs, note }: {
  L: Labels;
  names: string[];
  hero: { src: string; alt: string }[][];
  packs: PackView[];
  note: string;
}) {
  const [hn, setHn] = useState(0);
  const [hs, setHs] = useState(0);
  const [pk, setPk] = useState(0);
  const [auto, setAuto] = useState(true);
  const stage = useRef<HTMLImageElement>(null);
  const first = useRef(true);

  // Sân khấu tự đổi phong cách mỗi 1,9 giây cho tới khi người xem tự chọn.
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!document.hidden) setHs((i) => (i + 1) % packs.length); }, 1900);
    return () => clearInterval(id);
  }, [auto, packs.length]);

  // Mỗi lần đổi tên hay phong cách, mặt nảy lên một cái.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = stage.current;
    if (!el?.animate) return;
    // Giảm chuyển động: mặt mới chỉ mờ dần hiện ra, không nảy xoay.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.animate([{ opacity: 0.3 }, { opacity: 1 }], { duration: 200, easing: "ease-out" }); return; }
    el.animate(
      [{ transform: "scale(.82) rotate(-6deg)", opacity: 0.3 }, { transform: "scale(1.06) rotate(2deg)", opacity: 1, offset: 0.6 }, { transform: "none", opacity: 1 }],
      { duration: 520, easing: "cubic-bezier(.3,1.4,.5,1)" },
    );
  }, [hs, hn]);

  const cur = hero[hn][hs], P = packs[hs], Q = packs[pk];
  const zipPack = async () => {
    const files = await Promise.all(Q.faces.map(async (f, i) => ({
      name: `${pad(i)}-${slug(f.kind)}.svg`, data: new Uint8Array(await (await fetch(f.src)).arrayBuffer()),
    })));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(makeZip(files));
    a.download = `winkuri-${Q.id}.zip`;
    play("save");
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };

  return (
    <>
      {/* Hero kéo lên sau header để nền bg2 phủ cả header như bảng */}
      <section className="relative -mt-[74px] overflow-hidden border-b border-line bg-bg2 pt-[74px]">
        <div className="mx-auto grid max-w-[1236px] grid-cols-1 items-center gap-12 px-7 pt-9 pb-[70px] lg:grid-cols-[minmax(0,1fr)_460px]">
          <div>
            <span className={eyebrow}>{L.eyebrow}</span>
            <h1 className="mt-3 mb-0 font-display text-[clamp(44px,7.4vw,72px)] leading-none font-extrabold tracking-[-0.04em] text-ink">
              {L.h1a}<br />{L.h1b}
            </h1>
            <p className="mt-[18px] mb-0 max-w-[520px] text-[17.5px] leading-[1.6] font-semibold text-ink2">{L.lead}</p>
            <div role="group" aria-label={L.pickStyle} className="mt-7 flex flex-wrap gap-2">
              {packs.map((p, i) => (
                <button key={p.id} type="button" className="sy-pill" aria-pressed={hs === i} onClick={() => { setAuto(false); setHs(i); }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className={p.rim ? "sy-rim" : undefined} src={hero[hn][i].src} alt="" />{p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-center gap-[18px]">
            <div role="group" aria-label={L.pickName} className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-sunk p-1">
              {names.map((n, i) => (
                <button key={n} type="button" className="sy-name" aria-pressed={hn === i} onClick={() => setHn(i)}>{n}</button>
              ))}
            </div>
            <div className="relative grid aspect-square w-full max-w-[420px] place-items-center rounded-[48px] bg-surf shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)]">
              <span className="absolute top-5 left-[22px] font-mono text-[12.5px] font-medium text-ink2">{pad(hs)} / 09</span>
              <span className="absolute top-[18px] right-[22px] inline-flex h-7 items-center rounded-full bg-bg2 px-3 text-[12.5px] font-extrabold text-ink">{P.name}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img ref={stage} className={cn("aspect-square w-[69%]", P.rim && "sy-rim")} src={cur.src} alt={cur.alt} />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-[22px] flex justify-center gap-[5px]">
                {packs.map((p, i) => (
                  <span key={p.id} className={cn("h-1.5 rounded-md transition-[width,background] duration-300", hs === i ? "w-[22px] bg-brand" : "w-1.5 bg-line")} />
                ))}
              </div>
            </div>
            <code className="max-w-full rounded-[14px] bg-code px-4 py-2.5 font-mono text-[13.5px] font-medium break-words text-ink shadow-line">
              <span className="text-brand-text">&lt;Face</span> name=&quot;<span>{names[hn]}</span>&quot; pack=&quot;<span className="text-brand-text">{P.id}</span>&quot;{" "}
              <span className="text-brand-text">/&gt;</span>
            </code>
          </div>
        </div>
      </section>

      {/* Ma trận 3 tên × 9 phong cách */}
      <section className="mx-auto max-w-[1236px] px-7 pt-[clamp(64px,8vw,96px)] pb-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className={eyebrow}>{L.cmpEyebrow}</span>
            <h2 className={h2}>{L.cmpTitle}</h2>
          </div>
          <p className="m-0 max-w-[430px] text-[15.5px] leading-[1.6] font-semibold text-ink2">{L.cmpLead}</p>
        </div>
        <div className={cn(card, "mt-[34px] overflow-x-auto px-6 pt-[26px] pb-[18px]")}>
          <table className="sy-mx w-full min-w-[860px] table-fixed border-collapse">
            <colgroup><col className="w-[132px]" /></colgroup>
            <thead>
              <tr>
                <td />
                {packs.map((p) => <th key={p.id} scope="col" className="px-1 pb-3.5 text-center text-[13px] leading-[1.2] font-extrabold text-ink">{p.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {names.map((n, ni) => (
                <tr key={n}>
                  <th scope="row" className="py-2 pr-4 text-left whitespace-nowrap">
                    <span className="block font-display text-xl font-extrabold text-ink">{n}</span>
                    <span className="font-mono text-[11.5px] font-medium text-ink2">name=&quot;{n}&quot;</span>
                  </th>
                  {packs.map((p, si) => (
                    <td key={p.id} className="px-1 py-1.5 text-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className={cn("inline-block", p.rim && "sy-rim")} src={hero[ni][si].src} alt={hero[ni][si].alt} loading="lazy" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Khám phá từng bộ */}
      <section id="packs" className="mx-auto max-w-[1236px] scroll-mt-5 px-7 pt-[clamp(56px,7vw,80px)] pb-10">
        <span className={eyebrow}>{L.exEyebrow}</span>
        <h2 className={h2}>{L.exTitle}</h2>
        <div role="group" aria-label={L.pickPack} className="mt-7 flex gap-1.5 overflow-x-auto rounded-[26px] bg-sunk p-1.5 [scrollbar-width:none]">
          {packs.map((p, i) => (
            <button key={p.id} type="button" className="sy-tab" aria-pressed={pk === i} onClick={() => setPk(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async" className={p.rim ? "sy-rim" : undefined} src={p.cover} alt="" />{p.name}
            </button>
          ))}
        </div>
        <div className={cn(card, "mt-4 grid grid-cols-1 gap-7 p-5 sm:p-7 lg:grid-cols-[300px_minmax(0,1fr)]")}>
          <div className="flex flex-col gap-3.5">
            <span className="font-mono text-[13px] font-bold text-brand-text">{pad(pk)} / 09</span>
            <h3 className="m-0 font-display text-[clamp(34px,4.4vw,42px)] leading-none font-extrabold tracking-[-0.03em] text-ink">{Q.name}</h3>
            <p className="m-0 text-[15px] leading-[1.6] font-semibold text-ink2">{Q.vibe}</p>
            <dl className="mt-1 mb-0 grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-2.5 text-sm leading-[1.4] font-semibold">
              <dt className="text-ink2">{L.count}</dt><dd className="m-0 font-extrabold text-ink">{Q.faces.length}</dd>
              <dt className="text-ink2">{L.fit}</dt><dd className="m-0 font-extrabold text-ink">{Q.fit}</dd>
              <dt className="text-ink2">{L.palette}</dt>
              <dd className="m-0 flex gap-[5px]">
                {Q.dots.map((c) => <span key={c} className="size-5 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.12)]" style={{ background: c }} />)}
              </dd>
            </dl>
            <code className="mt-1.5 self-start rounded-xl bg-code px-[13px] py-[9px] font-mono text-[13px] font-medium text-ink shadow-line">
              pack=&quot;<span className="text-brand-text">{Q.id}</span>&quot;
            </code>
            <button type="button" data-sfx="none" onClick={zipPack} className="inline-flex h-11 items-center gap-2 self-start rounded-full bg-btn px-[18px] text-sm font-extrabold text-btn-ink">
              <Download className="size-[15px]" aria-hidden="true" />{L.download}
            </button>
          </div>
          <div className="grid grid-cols-3 content-start gap-0.5 sm:grid-cols-4 md:grid-cols-6">
            {Q.faces.map((f) => (
              <figure key={f.src} className="sy-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" className={Q.rim ? "sy-rim" : undefined} src={f.src} alt={f.alt} />
                <figcaption className="text-center">
                  <span className="block text-sm leading-[1.25] font-extrabold text-ink">{f.kind}</span>
                  <span className="block text-[12.5px] leading-[1.3] font-semibold text-ink2">{f.ex}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Bạn đang làm gì? */}
      <section className="mt-[60px] border-t border-line bg-bg2">
        <div className="mx-auto max-w-[1236px] px-7 pt-[clamp(64px,8vw,90px)] pb-20">
          <div className="text-center">
            <span className={eyebrow}>{L.useEyebrow}</span>
            <h2 className={h2}>{L.useTitle}</h2>
            <p className="mx-auto mt-3 mb-0 max-w-[520px] text-base leading-[1.6] font-semibold text-ink2">{L.useLead}</p>
          </div>
          <div className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {packs.map((p, i) => (
              <a key={p.id} className="sy-use" href="#packs" onClick={() => setPk(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={p.rim ? "sy-rim" : undefined} src={p.use} alt="" loading="lazy" />
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="font-display text-[17px] leading-[1.25] font-extrabold text-ink">{p.fit}</span>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-text">
                    {p.name}<ArrowRight className="size-[15px]" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                </span>
              </a>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-start gap-6 rounded-[28px] bg-surf px-[30px] py-[26px] shadow-line sm:flex-row sm:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="sy-rim size-[92px] flex-none animate-[pk-wiggle_2.6s_ease-in-out_infinite]"
              src={note}
              alt=""
              style={{ "--r": "-6deg" } as React.CSSProperties}
            />
            <div>
              <h2 className="m-0 font-display text-2xl leading-[1.2] font-extrabold text-ink">{L.noteTitle}</h2>
              <p className="mt-2 mb-0 max-w-[68ch] text-[15px] leading-[1.6] font-semibold text-ink2">{L.note}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
