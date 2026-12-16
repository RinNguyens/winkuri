import type { Metadata } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/site/theme";
import { SoundFx } from "@/components/site/sound";
import { hasLang, LANGS } from "@/i18n";
import "../globals.css";

/*
 * Font tự phục vụ, mỗi họ chia hai tệp: chữ Latin và phần dấu tiếng Việt.
 * Google chia thêm tệp "latin-ext" trùng các chữ đ, ơ, ư… nên trình duyệt tải cả ba; ở đây chỉ còn hai,
 * phần dấu khai báo đúng unicode-range nên chữ Việt luôn lấy từ tệp tiếng Việt (nhẹ hơn ~70KB mỗi trang).
 * Tệp lấy nguyên từ Google Fonts (giấy phép SIL OFL). Ghép họ: tệp Latin, rồi tệp tiếng Việt, rồi phông dự phòng.
 */
// next/font chỉ nhận giá trị viết thẳng, nên mỗi tệp một lời gọi. Tệp Latin không có phông dự phòng riêng: dự phòng đi sau tệp tiếng Việt.
const displayL = localFont({
  src: [{ path: "../fonts/baloo2-latin.woff2", weight: "700 800", style: "normal" }],
  variable: "--fd-l",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  adjustFontFallback: false,
});
const displayV = localFont({
  src: [{ path: "../fonts/baloo2-vietnamese.woff2", weight: "700 800", style: "normal" }],
  variable: "--fd-v",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB" }],
  adjustFontFallback: "Arial",
});
const bodyL = localFont({
  src: [{ path: "../fonts/nunito-latin.woff2", weight: "400 800", style: "normal" }],
  variable: "--fb-l",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  adjustFontFallback: false,
});
const bodyV = localFont({
  src: [{ path: "../fonts/nunito-vietnamese.woff2", weight: "400 800", style: "normal" }],
  variable: "--fb-v",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB" }],
  adjustFontFallback: "Arial",
});
const codeL = localFont({
  src: [{ path: "../fonts/jetbrainsmono-latin.woff2", weight: "400 500", style: "normal" }],
  variable: "--fc-l",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  adjustFontFallback: false,
});
const codeV = localFont({
  src: [{ path: "../fonts/jetbrainsmono-vietnamese.woff2", weight: "400 500", style: "normal" }],
  variable: "--fc-v",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB" }],
  adjustFontFallback: "Arial",
  preload: false,
});
const FONT_VARS = [displayL, displayV, bodyL, bodyV, codeL, codeV].map((f) => f.variable).join(" ");

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const en = lang === "en";
  return {
    metadataBase: new URL("https://winkuri.com"),
    title: { default: "Winkuri", template: "%s · Winkuri" },
    description: en
      ? "Living SVG faces for people and animals: they follow your cursor, blink and react."
      : "Khuôn mặt SVG sống cho người và động vật: nhìn theo con trỏ, chớp mắt và phản ứng theo cảm xúc.",
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning className={`${FONT_VARS} antialiased`}>
      <body className="min-h-dvh bg-background font-sans text-ink">
        <ThemeProvider>{children}<SoundFx /></ThemeProvider>
      </body>
    </html>
  );
}
