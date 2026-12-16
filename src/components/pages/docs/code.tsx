"use client";
import { useId, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { play } from "@/lib/sfx";

/** Mẩu mã có tô màu: chuỗi thường (màu chữ) hoặc [loại, chữ]. k từ khoá, s chuỗi, c chú thích, a thẻ/số, i chữ thường. */
export type Tok = string | ["k" | "s" | "c" | "a" | "i", string];

const COL = {
  k: "text-brand-text",
  s: "text-[#2f7d4f] dark:text-[#8ad9a8]",
  c: "text-ink2",
  a: "text-[#7c4dcc] dark:text-[#c4a6ff]",
  i: "text-ink",
};

export function Toks({ toks }: { toks: Tok[] }) {
  return <>{toks.map((x, i) => (typeof x === "string" ? x : <span key={i} className={COL[x[0]]}>{x[1]}</span>))}</>;
}
export const plain = (toks: Tok[]) => toks.map((x) => (typeof x === "string" ? x : x[1])).join("");

/** Biểu tượng chép như bản thiết kế. */
function CopyIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="8" y="8" width="13" height="13" rx="3" />
      <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
    </svg>
  );
}

/** Nút chép thật vào clipboard; đổi sang dấu tích một lúc. */
export function CopyButton({ text, label, className }: { text: () => string; label: string; className?: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  return (
    <button
      type="button"
      aria-label={label}
      data-sfx="none"
      onClick={() => {
        const s = text();
        const ok = () => { play("ding"); setDone(true); clearTimeout(timer.current); timer.current = setTimeout(() => setDone(false), 1400); };
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(s).then(ok, () => {});
        else {
          // trình duyệt cũ / không phải https: chép bằng ô nhập tạm
          const ta = document.createElement("textarea");
          ta.value = s; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); ok(); } catch {}
          ta.remove();
        }
      }}
      className={cn("dc-copy grid place-items-center border-0 text-ink2 transition-colors hover:text-ink", className)}
    >
      {done ? <Check className="size-[15px]" aria-hidden="true" /> : <CopyIcon />}
    </button>
  );
}

/** Thanh tab (role tablist), đi bằng phím mũi tên. */
function TabList({ names, sel, onSel, ids }: { names: string[]; sel: number; onSel: (i: number) => void; ids: (i: number) => [string, string] }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (i: number) => { const n = (i + names.length) % names.length; onSel(n); refs.current[n]?.focus(); };
  return (
    <div role="tablist" className="flex gap-0.5 overflow-x-auto rounded-xl bg-bg2 p-[3px]">
      {names.map((n, i) => (
        <button
          key={n}
          ref={(el) => { refs.current[i] = el; }}
          type="button"
          role="tab"
          id={ids(i)[0]}
          aria-controls={ids(i)[1]}
          aria-selected={sel === i}
          tabIndex={sel === i ? 0 : -1}
          className="dc-tab"
          onClick={() => onSel(i)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
            else if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
            else if (e.key === "Home") { e.preventDefault(); go(0); }
            else if (e.key === "End") { e.preventDefault(); go(names.length - 1); }
          }}
        >
          {n}
        </button>
      ))}
    </div>
  );
}

const PRE = "m-0 overflow-x-auto px-5 py-[18px] font-mono text-[13.5px] leading-[1.75] font-medium whitespace-pre text-ink";

/**
 * Khối mã: nhãn (tên tệp), tab tuỳ chọn, nút chép, phần mã tô màu.
 * Mỗi tab có thể mang nhãn riêng (vd. main.ts / Avatar.tsx).
 */
export function CodeBlock({ label, tabs, copyLabel }: { label?: string; tabs: { name?: string; label?: string; toks: Tok[] }[]; copyLabel: string }) {
  const [sel, setSel] = useState(0);
  const uid = useId();
  const ids = (i: number): [string, string] => [`${uid}-t${i}`, `${uid}-p${i}`];
  const many = tabs.length > 1;
  return (
    <div className="rounded-[20px] bg-sunk p-1 shadow-line">
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-2 pt-0.5 pr-1.5 pb-1 pl-3.5">
        <span className="text-[12.5px] font-extrabold text-ink2">{tabs[sel].label ?? label}</span>
        {many && <TabList names={tabs.map((x) => x.name ?? "")} sel={sel} onSel={setSel} ids={ids} />}
        <CopyButton text={() => plain(tabs[sel].toks)} label={copyLabel} className="ml-auto size-[30px] rounded-lg bg-transparent" />
      </div>
      <div className="rounded-2xl bg-code shadow-line">
        {tabs.map((x, i) => (
          <pre
            key={i}
            className={PRE}
            hidden={sel !== i}
            {...(many ? { role: "tabpanel", id: ids(i)[1], "aria-labelledby": ids(i)[0], tabIndex: 0 } : {})}
          >
            <Toks toks={x.toks} />
          </pre>
        ))}
      </div>
    </div>
  );
}
