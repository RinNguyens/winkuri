"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Copy, Download, Link2, Search } from "lucide-react";
import { makeZip } from "./zip";
import { play } from "@/lib/sfx";
import "./library.css";

export type Card = { k: string; src: string; g: string; name: string; sub: string[]; code: string; ex?: string; quirk?: string; bars?: [string, number][] };
export type SetView = { id: string; name: string; tag: string; faces: { src: string; label: string; alt: string }[] };
type Labels = Record<
  "badge" | "h1a" | "h1b" | "lead" | "search" | "placeholder" | "filter" | "empty" | "emptySub" | "more" | "details" | "inCode"
  | "copyCode" | "copyLink" | "hasSet" | "hint1" | "hint2" | "hint3" | "setsEyebrow" | "setsTitle" | "setsLead" | "zip" | "pickSet",
  string
>;

const PAGE = 30;
// Bỏ dấu để gõ "meo" vẫn ra "Mèo".
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
// Mã băm FNV-1a, hiện như "hạt giống" của gương mặt.
const seed = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(16).padStart(8, "0");
};
const slug = (s: string) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "winkuri";

function save(blob: Blob, name: string) {
  play("save");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
async function savePng(src: string, name: string) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  c.getContext("2d")?.drawImage(img, 0, 0, 512, 512);
  c.toBlob((b) => b && save(b, name));
}

/** Nút nhỏ đổi sang dấu tích một lúc sau khi bấm. */
function useFlash(): [boolean, () => void] {
  const [on, setOn] = useState(false);
  const tm = useRef<ReturnType<typeof setTimeout>>(undefined);
  return [on, () => { setOn(true); clearTimeout(tm.current); tm.current = setTimeout(() => setOn(false), 1400); }];
}

const sbtn = "inline-flex h-[42px] flex-1 items-center justify-center gap-[7px] rounded-xl bg-surf px-3 text-[13.5px] font-extrabold text-ink shadow-line";

export function LibraryView({ L, items, sets, groups, stickers, empty }: {
  L: Labels;
  items: Card[];
  sets: SetView[];
  groups: { g: string; label: string; n: number }[];
  stickers: { src: string; x: number; y: number; w: number; r: number; d: number }[];
  empty: string;
}) {
  const [g, setG] = useState("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState("sp-human");
  const [n, setN] = useState(PAGE);
  const [setId, setSetId] = useState("hu");
  const [codeOk, flashCode] = useFlash();
  const [linkOk, flashLink] = useFlash();
  const qRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  // Phím "/" đưa con trỏ vào ô tìm.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (e.key !== "/" || (el && (/input|textarea|select/i.test(el.tagName) || el.isContentEditable))) return;
      e.preventDefault();
      qRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const hay = useMemo(() => items.map((d) => norm(d.name + " " + d.sub.join(" "))), [items]);
  const list = useMemo(() => {
    const nq = norm(q.trim());
    return items.filter((d, i) => (g === "all" || d.g === g) && (!nq || hay[i].includes(nq)));
  }, [items, hay, g, q]);
  const shown = list.slice(0, n);
  const s = items.find((d) => d.k === sel) ?? items[0];
  const set = sets.find((x) => x.id === setId) ?? sets[0];
  const sSet = sets.find((x) => x.id === s.ex);
  const snippet = `<Face ${s.code} />`;

  const pick = (k: string) => {
    setSel(k);
    // Màn hẹp: bảng chi tiết nằm trên lưới, kéo lên cho thấy.
    if (window.matchMedia("(max-width: 1023px)").matches) panelRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  };
  const copy = (text: string, done: () => void) => { navigator.clipboard?.writeText(text).then(() => { play("ding"); done(); }, () => {}); };
  const zipSet = async () => {
    const files = await Promise.all(set.faces.map(async (f) => ({ name: `${slug(f.label)}.svg`, data: new Uint8Array(await (await fetch(f.src)).arrayBuffer()) })));
    save(makeZip(files), `winkuri-${slug(set.name)}.zip`);
  };

  return (
    <>
      {/* Hero kéo lên sau header để nền bg2 phủ cả header như bảng */}
      <section className="relative -mt-[74px] overflow-hidden border-b border-line bg-bg2 pt-[74px]">
        <div className="mx-auto grid max-w-[1296px] grid-cols-1 items-center gap-10 px-7 pt-10 pb-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <span className="inline-flex h-[30px] items-center gap-2 rounded-full bg-surf px-3 text-[12.5px] font-extrabold text-ink2 shadow-line">
              <span className="size-[7px] rounded-full bg-[#3fbf6f]" />{L.badge}
            </span>
            <h1 className="mt-5 mb-0 font-display text-[clamp(42px,7vw,68px)] leading-[1.02] font-extrabold tracking-[-0.035em] text-ink">
              {L.h1a}<br />{L.h1b}
            </h1>
            <p className="mt-[18px] mb-0 max-w-[520px] text-[17px] leading-[1.6] font-semibold text-ink2">{L.lead}</p>
            <div className="mt-[34px] flex flex-wrap gap-x-[34px] gap-y-5">
              {groups.slice(1).map((x) => (
                <div key={x.g} className="flex flex-col gap-0.5">
                  <span className="font-display text-[30px] leading-none font-extrabold tracking-[-0.02em] text-ink">{x.n}</span>
                  <span className="text-[13px] font-bold text-ink2">{x.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden="true" className="relative aspect-[540/440] w-full max-w-[540px] justify-self-center">
            {stickers.map((k, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={k.src}
                className="lb-stk"
                src={k.src}
                alt=""
                style={{
                  left: `${(k.x / 540) * 100}%`, top: `${(k.y / 440) * 100}%`, width: `${(k.w / 540) * 100}%`,
                  "--r": `${k.r}deg`, transform: `rotate(${k.r}deg)`, animation: `pk-float ${k.d}s ${(i * 0.4).toFixed(1)}s ease-in-out infinite`,
                } as React.CSSProperties}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Thanh tìm và lọc, dính trên đầu khi cuộn */}
      <div className="sticky top-0 z-[25] border-b border-line bg-background">
        <div className="mx-auto flex max-w-[1296px] flex-wrap items-center gap-x-4 gap-y-2.5 px-7 py-3">
          <label className="flex h-[46px] min-w-[220px] focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-brand-text flex-[1_1_100%] items-center gap-2.5 rounded-full bg-sunk pr-2 pl-4 text-ink2 sm:flex-[0_1_340px]">
            <Search className="size-[18px] flex-none" strokeWidth={2.4} aria-hidden="true" />
            <span className="sr-only">{L.search}</span>
            <input
              ref={qRef}
              className="lb-q"
              type="search"
              value={q}
              onChange={(e) => { setQ(e.target.value); setN(PAGE); }}
              placeholder={L.placeholder}
              autoComplete="off"
            />
            <kbd className="hidden h-[26px] items-center rounded-lg bg-surf px-2 font-mono text-xs font-medium text-ink2 shadow-line sm:inline-flex">/</kbd>
          </label>
          <div
            role="group"
            aria-label={L.filter}
            className="-mx-1 flex min-w-0 flex-1 gap-0.5 overflow-x-auto px-1 [scrollbar-width:none] lg:mx-0 lg:flex-none lg:flex-wrap lg:overflow-visible lg:px-0"
          >
            {groups.map((x) => (
              <button key={x.g} type="button" className="lb-chip" aria-pressed={g === x.g} onClick={() => { setG(x.g); setN(PAGE); }}>
                {x.label}<span className="font-mono text-[11.5px] font-medium">{x.n}</span>
              </button>
            ))}
          </div>
          <span aria-live="polite" className="ml-auto flex-none font-mono text-[12.5px] font-medium text-ink2">{shown.length} / {list.length}</span>
        </div>
      </div>

      <section id="all" className="mx-auto grid max-w-[1296px] grid-cols-1 gap-8 px-7 pt-[34px] pb-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-1.5 sm:grid-cols-[repeat(auto-fill,minmax(148px,1fr))]">
            {shown.map((d, i) => (
              <button
                key={g + d.k}
                type="button"
                className="lb-card"
                aria-pressed={d.k === s.k}
                aria-label={`${d.name}, ${d.sub.join(", ")}`}
                onClick={() => pick(d.k)}
                style={{ animationDelay: `${Math.min(i % PAGE, 20) * 18}ms` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.src} alt="" loading={i < PAGE ? undefined : "lazy"} />
                <span className="mt-1.5 text-[14.5px] leading-[1.2] font-extrabold text-ink">{d.name}</span>
                <span className="max-w-[130px] truncate text-xs leading-[1.3] font-semibold text-ink2">{d.sub.join(" · ")}</span>
              </button>
            ))}
          </div>
          {list.length === 0 && (
            <div className="flex flex-col items-center gap-2.5 pt-[70px] pb-[90px] text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async" src={empty} alt="" className="size-[120px]" />
              <p className="m-0 font-display text-[22px] font-extrabold text-ink">{L.empty.replace("{{q}}", q)}</p>
              <p className="m-0 text-[14.5px] font-semibold text-ink2">{L.emptySub}</p>
            </div>
          )}
          {list.length > shown.length && (
            <div className="mt-[22px] flex justify-center">
              <button
                type="button"
                onClick={() => setN(n + PAGE)}
                className="inline-flex h-[46px] items-center gap-2 rounded-full bg-surf px-[22px] text-[14.5px] font-extrabold text-ink shadow-[0_0_0_1px_var(--w-line),0_2px_6px_rgba(0,0,0,.05)]"
              >
                {L.more.replace("{{moreN}}", String(Math.min(PAGE, list.length - shown.length)))}
              </button>
            </div>
          )}
        </div>

        <aside
          ref={panelRef}
          aria-label={L.details}
          className="order-first scroll-mt-[150px] self-start overflow-hidden rounded-[30px] bg-surf shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)] lg:sticky lg:top-[88px] lg:order-none lg:scroll-mt-0"
        >
          <div className="relative grid h-[250px] place-items-center bg-bg2">
            <span aria-hidden="true" className="absolute size-[210px] rounded-full bg-surf opacity-70" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.name} className="relative size-[190px] animate-[pk-float_5s_ease-in-out_infinite]" />
            <span className="absolute top-4 left-4 inline-flex h-7 items-center rounded-full bg-surf px-3 text-xs font-extrabold text-ink shadow-line">
              {groups.find((x) => x.g === s.g)?.label}
            </span>
            <span className="absolute top-5 right-4 font-mono text-xs font-medium text-ink2">#{seed(s.name + s.k)}</span>
          </div>
          <div className="px-[22px] pt-5 pb-[22px]">
            <h2 className="m-0 font-display text-[30px] leading-[1.05] font-extrabold tracking-[-0.02em] text-ink">{s.name}</h2>
            <p className="mt-1.5 mb-0 text-sm leading-[1.45] font-bold text-ink2">{s.sub.join(" · ")}</p>
            {s.quirk && (
              <div className="mt-3.5 rounded-2xl bg-bg2 p-3.5">
                <p className="mt-0 mb-1.5 text-[13.5px] leading-[1.5] font-semibold text-ink2">{s.quirk}</p>
                {s.bars?.map(([b, v]) => (
                  <div key={b} className="mt-[7px] grid grid-cols-[78px_1fr_28px] items-center gap-2.5 text-[12.5px] font-bold text-ink2">
                    <span>{b}</span>
                    <span className="h-[7px] overflow-hidden rounded-[7px] bg-line">
                      <span className="block h-full rounded-[7px] bg-brand" style={{ width: `${v}%` }} />
                    </span>
                    <span className="text-right font-mono text-[11.5px] font-medium">{v}</span>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-[18px] mb-2 text-xs font-extrabold tracking-[.06em] text-ink2 uppercase">{L.inCode}</p>
            <div className="flex min-h-12 items-center gap-1.5 rounded-[14px] bg-code py-1.5 pr-1.5 pl-3.5 shadow-line">
              <code className="min-w-0 flex-1 font-mono text-[12.5px] leading-[1.5] font-medium break-words text-ink">
                <span className="text-brand-text">&lt;Face</span> {s.code} <span className="text-brand-text">/&gt;</span>
              </code>
              <button
                type="button"
                aria-label={L.copyCode}
                data-sfx="none"
                onClick={() => copy(snippet, flashCode)}
                className="grid size-[34px] flex-none place-items-center rounded-[10px] bg-surf text-ink2 shadow-line hover:text-ink"
              >
                {codeOk ? <Check className="size-[15px]" aria-hidden="true" /> : <Copy className="size-[15px]" aria-hidden="true" />}
              </button>
            </div>
            <div className="mt-2.5 flex gap-2">
              <button type="button" data-sfx="none" className={sbtn} onClick={async () => save(await (await fetch(s.src)).blob(), `${slug(s.name)}.svg`)}>
                <Download className="size-[15px]" aria-hidden="true" />SVG
              </button>
              <button type="button" data-sfx="none" className={sbtn} onClick={() => savePng(s.src, `${slug(s.name)}.png`)}>PNG</button>
              <button type="button" data-sfx="none" className={sbtn} aria-label={L.copyLink} onClick={() => copy(new URL(s.src, location.href).href, flashLink)}>
                {linkOk ? <Check className="size-[15px]" aria-hidden="true" /> : <Link2 className="size-[15px]" aria-hidden="true" />}
              </button>
            </div>
            {sSet ? (
              <a
                href="#sets"
                onClick={() => setSetId(sSet.id)}
                className="mt-3.5 flex items-center justify-between gap-2.5 rounded-[14px] bg-sunk px-3.5 py-3 text-[13.5px] font-extrabold text-ink no-underline"
              >
                <span>{L.hasSet.replace("{{sel.setN}}", String(sSet.faces.length))}</span>
                <ArrowRight className="size-[15px]" strokeWidth={2.4} aria-hidden="true" />
              </a>
            ) : (
              <p className="mt-3.5 mb-0 text-[13px] leading-[1.5] font-semibold text-ink2">
                {L.hint1} <code className="font-mono text-[12.5px] font-medium text-ink">expression</code>{L.hint2}{" "}
                <code className="font-mono text-[12.5px] font-medium text-ink">&quot;wink&quot;</code>{L.hint3}
              </p>
            )}
          </div>
        </aside>
      </section>

      <section id="sets" className="scroll-mt-[80px] border-t border-line bg-bg2">
        <div className="mx-auto max-w-[1296px] px-7 pt-[clamp(64px,8vw,90px)] pb-[clamp(72px,9vw,100px)]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="text-[13px] font-extrabold text-brand-text">{L.setsEyebrow}</span>
              <h2 className="mt-2.5 mb-0 font-display text-[clamp(34px,5vw,48px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-ink">{L.setsTitle}</h2>
              <p className="mt-3 mb-0 max-w-[560px] text-[16.5px] leading-[1.6] font-semibold text-ink2">{L.setsLead}</p>
            </div>
            <button type="button" data-sfx="none" onClick={zipSet} className="inline-flex h-[46px] items-center gap-2 rounded-full bg-btn px-5 text-[14.5px] font-extrabold text-btn-ink">
              <Download className="size-[15px]" aria-hidden="true" />{L.zip.replace("{{setName}}", set.name)}
            </button>
          </div>
          <div role="group" aria-label={L.pickSet} className="mt-8 flex flex-wrap gap-2.5">
            {sets.map((x) => (
              <button key={x.id} type="button" className="lb-tab" aria-pressed={setId === x.id} onClick={() => setSetId(x.id)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" src={x.faces[0].src} alt="" className="size-[46px] rounded-[14px] bg-bg2" />
                <span className="flex flex-col gap-0.5">
                  <span className="text-[15px] font-extrabold">{x.name}</span>
                  <span className="text-xs font-semibold opacity-75"><span>{x.tag}</span> · {x.faces.length}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="mt-[22px] rounded-[30px] bg-surf p-[18px] shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)]">
            <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-1 sm:grid-cols-[repeat(auto-fill,minmax(108px,1fr))]">
              {set.faces.map((f) => (
                <figure key={set.id + f.src} className="m-0 flex flex-col items-center gap-1.5 rounded-[18px] px-0.5 pt-3 pb-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="pk-lift size-[84px]" src={f.src} alt={f.alt} loading="lazy" />
                  <figcaption className="text-center text-[12.5px] font-bold text-ink2">{f.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
