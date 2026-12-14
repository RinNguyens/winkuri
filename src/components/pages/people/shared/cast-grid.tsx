"use client";
import { useState } from "react";
import { H2, Section } from "./ui";

export type CastCard = {
  id: string;
  /** Khoá nhóm để lọc (tuổi, nhóm, chủ đề). */
  group: string;
  badge: string;
  img: string;
  alt: string;
  name: string;
  /** Các dòng dưới tên: "accent" là chữ cam đậm, "muted" là chữ xám. */
  lines: { text: string; tone: "accent" | "accentSm" | "muted" }[];
};
export type CastChip = { id: string; label: string; n: string };

const TONE = {
  accent: "text-[12.5px] leading-[1.3] font-extrabold text-brand-text",
  accentSm: "text-[11.5px] leading-[normal] font-bold text-brand-text",
  muted: "text-[12.5px] leading-[1.4] font-semibold text-ink2",
};

/** Mục "Cả dàn": hàng nút lọc và lưới thẻ nhân vật. */
export function CastGrid({
  title,
  sub,
  groupLabel,
  chips,
  cards,
  img,
  className,
}: {
  title: string;
  sub: string;
  groupLabel: string;
  chips: CastChip[];
  cards: CastCard[];
  img: { w: number; h: number; mt: number };
  className?: string;
}) {
  const [on, setOn] = useState("all");
  const list = cards.filter((c) => on === "all" || c.group === on);
  return (
    <Section id="cast" className={className}>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <H2 sub={sub}>{title}</H2>
        <div role="group" aria-label={groupLabel} className="flex flex-wrap gap-2">
          {chips.map((c) => {
            const active = c.id === on;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setOn(c.id)}
                className={
                  "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border-0 px-4 text-sm leading-[normal] font-extrabold shadow-line " +
                  (active ? "bg-btn text-btn-ink" : "bg-surf text-ink")
                }
              >
                {c.label}
                <span className="font-mono text-xs font-medium opacity-70">{c.n}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-[26px] grid grid-cols-2 gap-3.5 sm:grid-cols-[repeat(auto-fill,minmax(168px,1fr))]">
        {list.map((p) => (
          <figure key={p.id} className="relative m-0 flex min-w-0 flex-col items-center gap-1 rounded-3xl bg-surf px-2.5 pt-4 pb-3.5 text-center shadow-line">
            <span className="absolute top-2.5 left-2.5 rounded-full bg-sunk px-2 py-0.5 text-xs leading-[normal] font-extrabold text-ink2">{p.badge}</span>
            <img loading="lazy" decoding="async" className="pk-lift max-w-full" src={p.img} alt={p.alt} style={{ width: img.w, height: img.h, marginTop: img.mt }} />
            <figcaption className="font-display text-[17px] leading-[1.2] font-extrabold text-ink">{p.name}</figcaption>
            {p.lines.map((l, i) => (
              <span key={i} className={TONE[l.tone]}>
                {l.text}
              </span>
            ))}
          </figure>
        ))}
      </div>
    </Section>
  );
}
