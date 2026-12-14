"use client";
import { useState } from "react";
import { CopyButton, Toks, plain, type Tok } from "./code";

export type PgArt = { label: string; prop: string; name: string; imgs: { src: string; alt: string }[] };

/** Sân thử: chọn nét vẽ, biểu cảm, bật/tắt nhìn theo; ảnh và đoạn mã đổi theo. */
export function Playground({
  arts, exIds, exLabels, L,
}: {
  arts: PgArt[];
  exIds: string[];
  exLabels: string[];
  L: { art: string; expr: string; track: string; on: string; off: string; copy: string };
}) {
  const [pa, setPa] = useState(0);
  const [pe, setPe] = useState(0);
  const [pt, setPt] = useState(true);
  const art = arts[pa];
  const cur = art.imgs[pe];
  // tên trong mã luôn khớp với ảnh đang hiện
  const toks: Tok[] = [["a", "<Face"], " name=", ["s", `"${art.name}"`], ["i", art.prop], " expression=", ["s", `"${exIds[pe]}"`], ["k", pt ? "" : " track={false}"], " ", ["a", "/>"]];
  const lbl = "mb-2.5 text-xs font-extrabold tracking-[.06em] text-ink2 uppercase";
  return (
    <div className="overflow-hidden rounded-[30px] bg-surf shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)]">
      <div className="grid-cols-1 grid md:grid-cols-[280px_minmax(0,1fr)]">
        <div className="relative grid place-items-center border-b border-line bg-bg2 p-[26px] md:border-r md:border-b-0">
          <span aria-hidden="true" className="absolute size-[220px] rounded-full bg-surf opacity-80" />
          <img loading="lazy" decoding="async" src={cur.src} alt={cur.alt} width={210} height={210} className="relative size-[210px] animate-[pk-float_5s_ease-in-out_infinite]" />
          <span className="absolute bottom-3.5 left-3.5 inline-flex h-[26px] items-center gap-1.5 rounded-full bg-surf px-2.5 text-xs font-extrabold text-ink2 shadow-line">
            <span className="size-[7px] rounded-full transition-colors" style={{ background: pt ? "#3fbf6f" : "var(--w-line)" }} />
            <span aria-live="polite">{pt ? L.on : L.off}</span>
          </span>
        </div>
        <div className="px-5 py-6 sm:px-[26px]">
          <p className={lbl}>{L.art}</p>
          <div className="flex flex-wrap gap-2">
            {arts.map((a, i) => (
              <button key={i} type="button" className="dc-chip" aria-pressed={pa === i} onClick={() => setPa(i)}>{a.label}</button>
            ))}
          </div>
          <div className="h-5" />
          <p className={lbl}>{L.expr}</p>
          <div className="flex flex-wrap gap-2">
            {exLabels.map((n, i) => (
              <button key={i} type="button" className="dc-chip" aria-pressed={pe === i} onClick={() => setPe(i)}>{n}</button>
            ))}
          </div>
          <div className="mt-4">
            <button
              type="button"
              aria-pressed={pt}
              onClick={() => setPt(!pt)}
              className="inline-flex h-10 items-center gap-2.5 border-0 bg-transparent px-1.5 text-[13.5px] font-extrabold text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <span aria-hidden="true" className="relative h-[22px] w-[38px] rounded-full transition-[background] duration-200" style={{ background: pt ? "var(--w-acc)" : "var(--w-line)" }}>
                <span className="absolute top-[3px] size-4 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,.25)] transition-[left] duration-200" style={{ left: pt ? 19 : 3 }} />
              </span>
              {L.track}
            </button>
          </div>
        </div>
      </div>
      <div className="px-[18px] pb-[18px]">
        <div className="flex items-center gap-2 rounded-2xl bg-code py-3.5 pr-2 pl-[18px] shadow-line">
          <code className="min-w-0 flex-1 font-mono text-sm leading-[1.6] font-medium whitespace-pre-wrap text-ink"><Toks toks={toks} /></code>
          <CopyButton text={() => plain(toks)} label={L.copy} className="size-[34px] flex-none rounded-[10px] bg-surf shadow-line" />
        </div>
      </div>
    </div>
  );
}
