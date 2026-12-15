import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { href, makeT, type Lang } from "@/i18n";
import { face } from "@/lib/faces";
import { ByLang } from "./by-lang";

export const metadata = { title: "404" };

// Trang 404 gọn, không header/footer: Next gửi kèm not-found với mọi trang trong [lang], nên giữ nó thật nhẹ.
// not-found không nhận params: dựng sẵn cả hai bản, phía trình duyệt chọn theo /vi hay không.
function NotFoundView({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  return (
    <main id="main" className="mx-auto flex max-w-[640px] flex-col items-center px-7 min-h-dvh justify-center py-16 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={face("/_blob/ef763a0f0d15390552f7d7655ee7059d")} alt="" width={150} height={150} className="size-[150px] animate-[pk-float_5s_ease-in-out_infinite]" />
      <h1 className="mt-7 mb-0 font-display text-[clamp(34px,6vw,52px)] leading-[1.08] font-extrabold tracking-[-0.03em] text-ink">
        {t("Trang này không có ở đây.", "This page isn't here.")}
      </h1>
      <p className="mt-4 mb-0 max-w-[460px] text-[17px] leading-[1.6] text-ink2">
        {t(
          "Có thể đường dẫn gõ nhầm, hoặc trang đã dời đi chỗ khác. Gương mặt vẫn còn đủ cả, chỉ là không ở địa chỉ này.",
          "The link may have a typo, or the page has moved. Every face is still here, just not at this address.",
        )}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        <Link href={href(lang, "home")} className="inline-flex h-[46px] items-center gap-2 rounded-full bg-btn px-5 text-[15px] font-extrabold text-btn-ink no-underline hover:text-btn-ink">
          {t("Về trang chủ", "Back to home")}<ArrowRight className="size-[15px]" strokeWidth={2.4} aria-hidden="true" />
        </Link>
        <Link href={href(lang, "library")} className="inline-flex h-[46px] items-center rounded-full bg-surf px-5 text-[15px] font-extrabold text-ink no-underline shadow-[0_0_0_1px_var(--w-line)]">
          {t("Xem thư viện", "Browse the library")}
        </Link>
      </div>
    </main>
  );
}

export default function NotFound() {
  return <ByLang vi={<NotFoundView lang="vi" />} en={<NotFoundView lang="en" />} />;
}
