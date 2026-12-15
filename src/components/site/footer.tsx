import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { href, makeT, type Lang, type Route } from "@/i18n";
import { face } from "@/lib/faces";
import { GITHUB, GITHUB_CHANGELOG, GITHUB_ISSUES } from "@/lib/links";
import { Logo } from "./icons";
import { NpmPill } from "./npm-pill";

// Chín gương mặt ló lên trên mép footer, mỗi cái nghiêng một chút.
const PEEK: [string, number][] = [
  ["3d06c88aecfb3bbf22c76314dc4379ae", -6], ["53855d476e172b3928492a8508a132c5", 4], ["fd1cac34685f97004af84cb1b03b10fd", -3],
  ["dd539583160a8713131028fe19a290f1", 6], ["503f59c5c62dfe6c7ae930ae3131ea17", -5], ["7a93801b7b17bfac598f0ef5ee6b0e51", 3],
  ["44475f70908f18475b9aa3727ae343b4", -4], ["3611166b6b36c81db01c09ccfd9909e6", 5], ["ef0051177313feb2092755cd9caa74a1", -2],
];

export function Footer({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const cols: [string, [string, Route | string][]][] = [
    ["Nhân vật", [["Mọi người", "people"], ["Anime", "anime"], ["Chibi", "chibi"], ["Phong cách", "styles"]]],
    ["Thư viện", [["Bắt đầu", "docs"], ["Tham số", "library"], ["Premium", "premium"]]],
    ["Cộng đồng", [["GitHub", GITHUB], ["Báo lỗi", GITHUB_ISSUES], ["Nhật ký thay đổi", GITHUB_CHANGELOG]]],
  ];
  return (
    <footer className="relative mt-[76px] border-t border-line bg-bg2 text-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[76px] flex h-[76px] justify-center overflow-hidden">
        <div className="pointer-events-auto flex gap-[26px]">
          {PEEK.map(([id, r], i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img loading="lazy" decoding="async" key={id} className="pk-peek" src={face(id)} alt="" style={{ "--r": `${r}deg`, "--d": `${(i * 0.5).toFixed(2)}s` } as React.CSSProperties} />
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-[1236px] grid-cols-2 gap-10 px-7 pt-16 md:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
        <div className="col-span-2 flex flex-col items-start gap-[18px] md:col-span-1">
          <Link href={href(lang, "home")} className="flex items-center text-ink hover:text-ink">
            <Logo height={34} />
          </Link>
          <p className="m-0 max-w-[360px] font-display text-[26px] leading-[1.2] font-extrabold tracking-[-0.02em]">{t("Thêm một gương mặt biết nhìn cho trang của bạn.")}</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <NpmPill label={t("Sao chép lệnh cài đặt")} />
            <Link href={href(lang, "docs")} className="inline-flex h-[46px] items-center gap-2 rounded-full bg-btn px-5 text-[15px] font-extrabold text-btn-ink no-underline hover:text-btn-ink">
              {t("Đọc tài liệu")}<ArrowRight className="size-[15px]" strokeWidth={2.4} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <nav aria-label={t("Chân trang")} className="contents">
          {cols.map(([title, items]) => (
            <div key={title}>
              <p className="mb-4 text-[12.5px] font-extrabold tracking-[.08em] text-ink2 uppercase">{t(title)}</p>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[15px] font-bold">
                {items.map(([label, to]) => (
                  <li key={label}>
                    {to.startsWith("http")
                      ? <a className="pk-flink" href={to}>{t(label)}</a>
                      : <Link className="pk-flink" href={href(lang, to as Route)}>{t(label)}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      {/* Logo thật to ở cuối trang: bạn nhỏ thỉnh thoảng thụt xuống sau chữ w rồi ló lên, mắt liếc quanh. */}
      <div aria-hidden="true" className="mx-auto mt-14 flex max-w-[1236px] justify-center px-7 pb-8 text-ink">
        <Logo motion height={248} style={{ width: "min(960px, 100%)", height: "auto" }} />
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1236px] flex-wrap items-center justify-between gap-4 px-7 py-[18px] text-[13.5px] font-semibold text-ink2">
          <span>{t("© 2026 Winkuri · mã nguồn mở, giấy phép MIT", "© 2026 Winkuri · open source, MIT licence")}</span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-2 rounded-full bg-[#3fbf6f]" />
            <span>{t("Vẽ bằng SVG thuần, không cần ảnh")}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
