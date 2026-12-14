import { Header } from "./header";
import { Footer } from "./footer";
import { makeT, type Lang, type Route } from "@/i18n";

/** Khung chung của mọi trang: header, nội dung, footer. */
export function PageShell({ lang, active, children }: { lang: Lang; active: Route; children: React.ReactNode }) {
  const t = makeT(lang);
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[100] -translate-y-[200%] rounded-full bg-btn px-5 py-3 text-[15px] font-extrabold text-btn-ink no-underline shadow-soft focus:translate-y-0 hover:text-btn-ink"
      >
        {t("Bỏ qua tới nội dung", "Skip to content")}
      </a>
      <Header lang={lang} active={active} />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer lang={lang} />
    </>
  );
}
