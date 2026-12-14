// Phần dùng chung của ba trang nhân vật (Mọi người, Anime, Chibi).
import { cn } from "@/lib/utils";

/** Ô bóng đổ + viền mảnh như T["shadow"], T["ring"] của bảng. */
export const PANEL = "rounded-[32px] bg-surf shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)]";

/** Một khúc nội dung rộng 1180px (cộng lề 28px mỗi bên). */
export function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("mx-auto max-w-[1236px] scroll-mt-24 px-5 sm:px-7", className)}>
      {children}
    </section>
  );
}

/** Tiêu đề mục, kèm dòng phụ nhỏ bên cạnh. */
export function H2({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-3">
      <h2 className="m-0 font-display text-[clamp(28px,5vw,34px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink">{children}</h2>
      {sub && <span className="text-[13.5px] leading-[normal] font-bold text-ink2">{sub}</span>}
    </div>
  );
}

/** Nhãn "Mới · …" trên tiêu đề lớn. */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-[30px] items-center gap-2 rounded-full bg-sunk px-3 text-[12.5px] leading-[normal] font-extrabold text-brand-text">
      <span className="size-[7px] rounded-full bg-brand" />
      {children}
    </span>
  );
}

/** Tiêu đề lớn của phần đầu trang. */
export function H1({ children }: { children: React.ReactNode }) {
  return <h1 className="mt-[18px] mb-0 font-display text-[clamp(44px,9vw,64px)] leading-none font-extrabold tracking-[-0.035em] text-ink">{children}</h1>;
}

export function Lead({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 mb-0 text-[17px] leading-[1.65] font-semibold text-ink2">{children}</p>;
}

const ARROW = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Hai nút đầu trang: nút đậm có mũi tên, nút nhạt. Cả hai nhảy tới một mục trong trang. */
export function HeroLinks({ primary, secondary }: { primary: [string, string]; secondary: [string, string] }) {
  return (
    <div className="mt-[26px] flex flex-wrap gap-2.5">
      <a href={primary[1]} className="inline-flex h-[46px] items-center gap-2 rounded-full bg-btn px-[22px] text-[15px] leading-[normal] font-extrabold text-btn-ink no-underline">
        {ARROW}
        {primary[0]}
      </a>
      <a href={secondary[1]} className="inline-flex h-[46px] items-center gap-2 rounded-full bg-surf px-5 text-[15px] leading-[normal] font-extrabold text-ink no-underline shadow-[0_0_0_1px_var(--w-line),0_2px_6px_rgba(0,0,0,.05)]">
        {secondary[0]}
      </a>
    </div>
  );
}

/** Bong bóng thoại nhỏ có đuôi bên trái. */
export function Bubble({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={cn("absolute", className)} style={style}>
      <span className="relative inline-block rounded-[14px] bg-surf px-[11px] py-1.5 text-[13px] leading-[1.2] font-extrabold whitespace-nowrap text-ink shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)]">
        {children}
        <span aria-hidden="true" className="absolute -bottom-[5px] left-3.5 size-2.5 rotate-45 rounded-[0_0_3px_0] bg-surf" />
      </span>
    </div>
  );
}

/** Hàng viên số liệu dưới phần đầu trang. */
export function Stats({ items }: { items: [string, string][] }) {
  return (
    <div className="mx-auto flex max-w-[1236px] flex-wrap gap-2.5 px-5 pt-11 sm:px-7">
      {items.map(([text, col]) => (
        <span key={text} className="inline-flex h-[34px] items-center gap-[7px] rounded-full bg-surf px-3.5 text-[13.5px] leading-[normal] font-extrabold text-ink shadow-line">
          <span className="size-2 rounded-full" style={{ background: col }} />
          {text}
        </span>
      ))}
    </div>
  );
}

/** Khung mã nhỏ. */
export function CodeBox({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("max-w-full overflow-x-auto rounded-[14px] bg-code px-4 py-3 shadow-line", className)}>
      <code className="font-mono text-[13.5px] leading-[normal] font-medium whitespace-nowrap text-ink">{children}</code>
    </div>
  );
}
/** Từ khoá và chuỗi trong mã. */
export const Kw = ({ children }: { children: React.ReactNode }) => <span className="text-brand-text">{children}</span>;
export const Str = ({ children }: { children: React.ReactNode }) => <span className="text-ink2">&quot;{children}&quot;</span>;

/** Khối "vẽ cho tử tế": ba thẻ có ảnh nhỏ, tiêu đề, đoạn giải thích. */
export function CareSection({ title, rules }: { title: string; rules: { img: string; w: number; h: number; title: string; text: string }[] }) {
  return (
    <Section className="pt-[84px] pb-24">
      <H2>{title}</H2>
      <div className="mt-[22px] flex flex-wrap gap-3.5">
        {rules.map((r) => (
          <div key={r.title} className="flex min-w-0 flex-[1_1_344px] items-start gap-4 rounded-[26px] bg-surf p-[22px] shadow-line">
            <img loading="lazy" decoding="async" src={r.img} alt="" className="flex-none" style={{ width: r.w, height: r.h }} />
            <div>
              <p className="mt-1 mb-1.5 font-display text-[18px] leading-[1.25] font-extrabold text-ink">{r.title}</p>
              <p className="m-0 text-[14.5px] leading-[1.6] font-semibold text-ink2">{r.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** Lưới nét mặt (9 cột ở màn rộng). */
export function ExprGrid({ items }: { items: { id: string; img: string; label: string; alt: string }[] }) {
  return (
    <div className="grid grid-cols-3 gap-x-1.5 gap-y-3.5 sm:grid-cols-6 lg:grid-cols-9">
      {items.map((e) => (
        <figure key={e.id} className="m-0 flex flex-col items-center gap-0.5">
          <img loading="lazy" decoding="async" className="pk-lift aspect-square w-full max-w-24" src={e.img} alt={e.alt} />
          <figcaption className="text-[13px] leading-[normal] font-extrabold text-ink">{e.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Cặp chữ [tiếng Việt, tiếng Anh] trong dữ liệu. */
export type Pair = readonly [string, string];
