"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Bỏ dấu và viết thường, để "tham so" vẫn tìm ra "Tham số". */
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();

/**
 * Mục lục trái: mục đang xem được đánh dấu (bấm hoặc cuộn tới).
 * Ô tìm ở trên lọc các mục theo tên; ⌘K / Ctrl K để nhảy vào ô, Enter để tới mục đầu tiên.
 * Dưới lg thu lại thành một nút mở/đóng.
 */
export function DocNav({
  groups, ids, label, navLabel, search, footer,
}: {
  groups: { title: string; items: [string, string][] }[];
  ids: string[];
  label: string;
  navLabel: string;
  search: { label: string; empty: string };
  footer: React.ReactNode; // liên kết và phiên bản
}) {
  const [cur, setCur] = useState(ids[0]);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [mod, setMod] = useState("Ctrl");
  const qRef = useRef<HTMLInputElement>(null);
  // Chữ của từng mục, đọc từ trang khi bắt đầu gõ: tìm cả trong nội dung chứ không chỉ tên mục.
  const [body, setBody] = useState<Record<string, string>>({});
  const shown = useMemo(() => {
    const k = fold(q.trim());
    if (!k) return groups;
    return groups
      .map((g) => ({ ...g, items: g.items.filter(([id, t]) => fold(t).includes(k) || fold(g.title).includes(k) || (body[id] || "").includes(k)) }))
      .filter((g) => g.items.length);
  }, [groups, q, body]);
  const readBody = () => {
    if (Object.keys(body).length) return;
    const m: Record<string, string> = {};
    for (const id of ids) m[id] = fold(document.getElementById(id)?.textContent || "");
    setBody(m);
  };
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) setMod("⌘");
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen(true); qRef.current?.focus(); qRef.current?.select(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const go = (id: string) => {
    setCur(id); setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
  };
  useEffect(() => {
    let raf = 0;
    const spy = () => {
      raf = 0;
      let on = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        // mục có tiêu đề đã lên tới phần trên màn hình
        if (el && el.getBoundingClientRect().top + (id === ids[0] ? 0 : 72) <= 140) on = id;
      }
      setCur(on);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(spy); };
    window.addEventListener("scroll", onScroll, { passive: true });
    spy();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [ids]);
  const grp = "mt-[22px] mb-1.5 ml-3 text-xs font-extrabold tracking-[.06em] text-ink2 uppercase";
  return (
    <aside aria-label={label} className="self-start pt-1 lg:sticky lg:top-5 lg:pb-[30px]">
      <label className="flex h-[42px] items-center gap-2 rounded-xl bg-sunk pr-2 pl-3 text-ink2 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-brand-text">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        <span className="sr-only">{search.label}</span>
        <input
          ref={qRef}
          type="search"
          value={q}
          placeholder={search.label}
          onFocus={readBody}
          onChange={(e) => { setQ(e.target.value); if (e.target.value) setOpen(true); }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && shown[0]) { e.preventDefault(); go(shown[0].items[0][0]); }
            if (e.key === "Escape") { setQ(""); }
          }}
          className="dc-find min-w-0 flex-1 border-0 bg-transparent text-[14px] font-bold text-ink outline-none placeholder:text-ink2"
        />
        <kbd aria-hidden="true" className="hidden h-6 flex-none items-center rounded-[7px] bg-surf px-[7px] font-mono text-xs font-medium text-ink2 shadow-line lg:inline-flex">{mod === "⌘" ? "⌘K" : "Ctrl K"}</kbd>
      </label>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="mt-3 flex w-full items-center justify-between rounded-[10px] border-0 bg-transparent px-3 py-[7px] text-sm font-extrabold text-ink shadow-line focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-text lg:hidden"
      >
        {label}
        <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      <div className={cn(open ? "block" : "hidden", "lg:block")}>
        <nav aria-label={navLabel}>
          {shown.map((g) => (
            <div key={g.title}>
              <p className={grp}>{g.title}</p>
              {g.items.map(([id, t]) => (
                <a key={id} className="dc-nav" href={`#${id}`} aria-current={cur === id ? "true" : "false"} onClick={() => { setCur(id); setOpen(false); }}>{t}</a>
              ))}
            </div>
          ))}
          {!shown.length && <p className="mt-4 mb-0 ml-3 text-sm font-semibold text-ink2">{search.empty.replace("{q}", q.trim())}</p>}
        </nav>
        {footer}
      </div>
    </aside>
  );
}

/** Hỏi đáp: mở một câu một lúc, câu đầu mở sẵn. */
export function Faq({ items }: { items: [string, string][] }) {
  const [fq, setFq] = useState(0);
  return (
    <div className="border-t border-line">
      {items.map(([q, a], i) => (
        <div key={i} className="border-b border-line">
          <button type="button" className="dc-q" id={`faq-q${i}`} aria-controls={`faq-a${i}`} aria-expanded={fq === i} onClick={() => setFq(fq === i ? -1 : i)}>
            <span>{q}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          </button>
          <p id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} hidden={fq !== i} className="-mt-1 mb-0 pr-10 pb-5 pl-1 text-[15px] leading-[1.65] font-semibold text-ink2">{a}</p>
        </div>
      ))}
    </div>
  );
}

/** "Trang này có giúp được bạn không?": ba gương mặt, lời cảm ơn đổi theo. */
export function Feedback({ title, msgs, opts }: { title: string; msgs: string[]; opts: { img: string; label: string }[] }) {
  const [fb, setFb] = useState(-1);
  return (
    <div className="mt-16 flex flex-wrap items-center justify-between gap-5 rounded-[26px] bg-bg2 p-5 sm:p-6">
      <div>
        <p className="m-0 font-display text-xl font-extrabold text-ink">{title}</p>
        <p aria-live="polite" className="mt-1 mb-0 text-sm font-semibold text-ink2">{msgs[fb + 1]}</p>
      </div>
      <div className="flex gap-2 sm:gap-2.5">
        {opts.map((o, i) => (
          <button key={i} type="button" className="dc-qs" aria-pressed={fb === i} onClick={() => setFb(i)}>
            <img loading="lazy" decoding="async" src={o.img} alt="" width={50} height={50} className="size-[50px]" />
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
