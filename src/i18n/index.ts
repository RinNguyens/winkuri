import EN from "./en.json";

export const LANGS = ["en", "vi"] as const;
export type Lang = (typeof LANGS)[number];
export const hasLang = (l: string): l is Lang => (LANGS as readonly string[]).includes(l);

const D = EN.D as Record<string, string>;
const LOW = EN.LOW as Record<string, string>;
const SPC = EN.SPC as Record<string, string>;
const TRAIT_L = EN.TRAIT_L as Record<string, string>;
const NAME: Record<string, string> = { "Mèo Mochi": "Mochi the cat", "mèo Mochi": "Mochi the cat" };

/** Dịch một câu tiếng Việt sang tiếng Anh theo đúng từ điển đã dùng cho bản thiết kế. */
export function toEn(s: string): string {
  const core = s.trim();
  if (!core) return s;
  const lead = s.slice(0, s.length - s.trimStart().length);
  const trail = s.slice(s.trimEnd().length);
  let out: string | undefined = D[core] ?? LOW[core];
  if (out === undefined) {
    const m = core.match(/^(.+), (.+)$/);
    if (m && LOW[m[2]]) out = `${D[m[1]] ?? NAME[m[1]] ?? m[1]}, ${LOW[m[2]]}`;
    const m2 = core.match(/^(\S+(?: trúc)?) · tính (.+?)( · #\w+)?$/);
    if (out === undefined && m2 && SPC[m2[1]] && TRAIT_L[m2[2]]) out = `${SPC[m2[1]]} · ${TRAIT_L[m2[2]]}${m2[3] ?? ""}`;
    const m3 = core.match(/^Thảo Vy (.+)$/);
    if (out === undefined && m3 && LOW[m3[1]]) out = `Thảo Vy the ${LOW[m3[1]]}`;
    if (out === undefined && NAME[core]) out = NAME[core];
  }
  return out === undefined ? s : lead + out + trail;
}

/**
 * t("câu tiếng Việt") → câu đó ở ngôn ngữ đang xem.
 * Viết chữ tiếng Việt trong mã; bản tiếng Anh lấy từ từ điển, hoặc từ tham số thứ hai nếu có.
 */
export type T = (vi: string, en?: string) => string;
export function makeT(lang: Lang): T {
  return (vi, en) => (lang === "vi" ? vi : (en ?? toEn(vi)));
}

export type Route = "home" | "library" | "people" | "anime" | "chibi" | "styles" | "docs" | "system" | "premium";
export const ROUTES: Record<Route, string> = {
  home: "/", library: "/library", people: "/people", anime: "/anime", chibi: "/chibi", styles: "/styles", docs: "/docs", system: "/system", premium: "/premium",
};
/** Đường dẫn của một trang ở một ngôn ngữ: tiếng Anh (mặc định) không có tiền tố, tiếng Việt nằm dưới /vi. */
export function href(lang: Lang, route: Route, hash = ""): string {
  const p = ROUTES[route];
  const base = lang === "en" ? p : p === "/" ? "/vi" : `/vi${p}`;
  return base + hash;
}

/** Canonical và hreflang của một trang: mỗi trang trỏ tới chính nó ở hai ngôn ngữ (không phải trang chủ). */
export function alternatesFor(lang: string, route: Route) {
  return {
    canonical: href(lang === "vi" ? "vi" : "en", route),
    languages: { vi: href("vi", route), en: href("en", route), "x-default": href("en", route) },
  };
}
