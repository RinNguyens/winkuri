"use client";
// Phần có trạng thái của trang Premium: đơn vị tiền (VND/USD) dùng chung cho thẻ giá và dải cuối trang, và các câu hỏi mở/đóng.
import { createContext, useContext, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import type { Lang } from "@/i18n";
import { cn } from "@/lib/utils";
import { PRICES, type Currency } from "./data";

const Ctx = createContext<{ cur: Currency; setCur: (c: Currency) => void; lang: Lang }>({ cur: "USD", setCur: () => {}, lang: "en" });

/** Bọc cả trang: tiếng Việt mặc định xem giá bằng VND, tiếng Anh bằng USD. */
export function CurrencyProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const [cur, setCur] = useState<Currency>(lang === "vi" ? "VND" : "USD");
  return <Ctx.Provider value={{ cur, setCur, lang }}>{children}</Ctx.Provider>;
}

function sep(n: number, vi: boolean) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, vi ? "." : ",");
}
function usd(n: number) {
  return "$" + (Math.round(n * 100) % 100 === 0 ? String(Math.round(n)) : n.toFixed(2));
}

/** Giá đã định dạng cho đơn vị tiền đang chọn. */
function usePrices() {
  const { cur, lang } = useContext(Ctx);
  const vi = lang === "vi";
  const { year, life } = PRICES[cur];
  const money = (n: number) => (cur === "VND" ? sep(n, vi) + (vi ? "đ" : "₫") : usd(n));
  const monthly = cur === "VND" ? money(Math.round(year / 12 / 100) * 100) : usd(year / 12);
  const ratio = year > 0 ? (life / year).toFixed(1) : "0";
  const r = vi ? ratio.replace(".", ",") : ratio;
  return {
    year: money(year),
    life: money(life),
    yearSub: vi ? `Khoảng ${monthly} mỗi tháng, trả một lần mỗi năm` : `About ${monthly} a month, billed once a year`,
    lifeSub: vi ? `Bằng khoảng ${r} năm gói năm, rồi miễn phí mãi` : `About ${r} years of yearly, then free forever`,
  };
}

export function CurrencyToggle({ label, group }: { label: string; group: string }) {
  const { cur, setCur, lang } = useContext(Ctx);
  const p = usePrices();
  // Chỉ đọc giá mới sau khi người dùng đổi đơn vị, không đọc lúc tải trang.
  const [changed, setChanged] = useState(false);
  const vi = lang === "vi";
  const announce = changed ? (vi ? `Giá bằng ${cur}: gói 1 năm ${p.year}, trọn đời ${p.life}.` : `Prices in ${cur}: 1 year ${p.year}, lifetime ${p.life}.`) : "";
  return (
    <div className="mt-[30px] flex flex-wrap items-center justify-center gap-3">
      <span className="text-sm font-bold text-ink2">{label}</span>
      <div role="group" aria-label={group} className="inline-flex gap-1 rounded-full bg-sunk p-1 shadow-line">
        {(["VND", "USD"] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === cur}
            onClick={() => {
              setCur(c);
              setChanged(true);
            }}
            className={cn(
              "h-10 min-w-[88px] rounded-full px-[18px] text-sm font-extrabold transition-colors",
              c === cur ? "bg-surf text-ink shadow-[0_1px_2px_rgba(36,32,31,.06),0_0_0_1px_var(--w-line)]" : "bg-transparent text-ink2 hover:text-ink",
            )}
          >
            {c === "VND" ? "VND ₫" : "USD $"}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{announce}</p>
    </div>
  );
}

/** Dòng giá to + chữ phụ của một gói. */
export function PlanPrice({ plan, per, className, perClass, subClass }: { plan: "year" | "life"; per: string; className?: string; perClass?: string; subClass?: string }) {
  const p = usePrices();
  return (
    <>
      <div className="mt-6 flex flex-wrap items-baseline gap-2">
        <span className={cn("font-display text-[clamp(44px,7vw,54px)] leading-none font-extrabold tracking-[-0.03em] tabular-nums", className)}>{p[plan]}</span>
        <span className={cn("text-base font-bold", perClass)}>{per}</span>
      </div>
      <p className={cn("mt-2.5 mb-0 text-sm leading-[1.4] font-bold", subClass)}>{plan === "year" ? p.yearSub : p.lifeSub}</p>
    </>
  );
}

/** Hai nút ở dải cuối trang, kèm giá đang chọn. */
export function CtaButtons({ life, year }: { life: string; year: string }) {
  const p = usePrices();
  return (
    <div className="mt-7 flex flex-wrap justify-center gap-2.5">
      <a href="#plans" className="hm-buy inline-flex h-[50px] items-center gap-2 rounded-full px-6 text-[15.5px] font-extrabold no-underline">
        {life} {p.life}
        <ArrowRight className="size-[15px]" strokeWidth={2.4} aria-hidden="true" />
      </a>
      <a href="#plans" className="hm-buy2 inline-flex h-[50px] items-center gap-2 rounded-full bg-surf px-[22px] text-[15.5px] font-extrabold text-ink no-underline shadow-[0_0_0_1px_var(--w-line),0_2px_6px_rgba(0,0,0,.05)]">
        {year} {p.year}
      </a>
    </div>
  );
}

/** Hỏi đáp hai cột; câu đầu mở sẵn. */
export function Faq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<boolean[]>(() => items.map((_, i) => i === 0));
  return (
    <div className="mt-[26px] grid items-start gap-3.5 md:grid-cols-2">
      {items.map(([q, a], i) => {
        const id = `faq-${i}`;
        return (
          <div key={q} className="min-w-0 rounded-3xl bg-surf shadow-line">
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={open[i]}
                aria-controls={id}
                onClick={() => setOpen((o) => o.map((v, k) => (k === i ? !v : v)))}
                className="flex w-full items-center justify-between gap-4 bg-transparent px-[22px] py-5 text-left font-display text-[17px] leading-[1.35] font-extrabold text-ink"
              >
                <span>{q}</span>
                <span
                  aria-hidden="true"
                  className={cn("grid size-8 flex-none place-items-center rounded-full bg-sunk text-ink transition-transform duration-300 ease-[cubic-bezier(.3,1.6,.5,1)]", open[i] && "rotate-45")}
                >
                  <Plus className="size-3.5" strokeWidth={2.8} />
                </span>
              </button>
            </h3>
            <p id={id} hidden={!open[i]} className="m-0 px-[22px] pb-[22px] text-[15px] leading-[1.6] font-semibold text-ink2">
              {a}
            </p>
          </div>
        );
      })}
    </div>
  );
}
