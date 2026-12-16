import Link from "next/link";
import { Menu } from "lucide-react";
import { href, makeT, type Lang, type Route } from "@/i18n";
import { GITHUB } from "@/lib/links";
import { cn } from "@/lib/utils";
import { GithubIcon, Logo, SparkleIcon } from "./icons";
import { ThemeToggle } from "./theme";
import { SoundToggle } from "./sound";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export const NAV: [string, Route][] = [
  ["Thư viện", "library"], ["Mọi người", "people"], ["Anime", "anime"], ["Chibi", "chibi"],
  ["Phong cách", "styles"], ["Tài liệu", "docs"],
  // Hệ thiết kế đang ẩn: trang /system vẫn còn nhưng không có trên menu. Thêm lại ["Hệ thiết kế", "system"] để hiện.
];

export function Header({ lang, active }: { lang: Lang; active: Route }) {
  const t = makeT(lang);
  const other: Lang = lang === "vi" ? "en" : "vi";
  return (
    <header className="relative z-30 mx-auto flex h-[74px] max-w-[1236px] items-center justify-between gap-4 px-7">
      <Link href={href(lang, "home")} className="flex items-center text-ink hover:text-ink">
        <Logo height={30} />
      </Link>
      <nav aria-label={t("Chính")} className="hidden gap-3 lg:flex xl:gap-[26px]">
        {NAV.map(([label, r]) => {
          const on = r === active;
          return (
            <Link
              key={r}
              href={href(lang, r)}
              aria-current={on ? "page" : undefined}
              className={cn("relative inline-flex h-10 items-center px-1.5 text-[15px] whitespace-nowrap no-underline", on ? "font-extrabold text-ink" : "font-bold text-ink2")}
            >
              {t(label)}
              {on && <span aria-hidden="true" className="absolute inset-x-1.5 bottom-0.5 h-[3px] rounded-[3px] bg-brand" />}
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center gap-2">
        <Link
          href={href(lang, "premium")}
          aria-current={active === "premium" ? "page" : undefined}
          className="hm-prem hidden h-[38px] items-center gap-[7px] rounded-full px-3.5 text-sm font-extrabold no-underline sm:inline-flex"
        >
          <SparkleIcon />Premium
        </Link>
        <Link
          href={href(other, active)}
          lang={other}
          aria-label={other === "en" ? "English version" : "Bản tiếng Việt"}
          className="inline-flex h-[38px] items-center rounded-full bg-sunk px-3 text-[13px] font-extrabold text-ink no-underline"
        >
          {other.toUpperCase()}
        </Link>
        <a
          href={GITHUB}
          className="hidden h-[38px] items-center gap-2 rounded-full bg-surf px-3.5 text-sm font-bold text-ink no-underline shadow-[0_0_0_1px_var(--w-line),0_1px_2px_rgba(0,0,0,.05)] sm:inline-flex"
        >
          <GithubIcon />GitHub
        </a>
        <SoundToggle labels={{ mute: t("Tắt âm thanh", "Mute sounds"), unmute: t("Bật âm thanh", "Turn sounds on") }} />
        <ThemeToggle labels={{ toDark: t("Chuyển sang giao diện tối"), toLight: t("Chuyển sang giao diện sáng") }} />
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={t("Mở menu", "Open menu")}
            className="grid size-[38px] place-items-center rounded-full text-ink2 hover:bg-sunk hover:text-ink lg:hidden"
          >
            <Menu className="size-[18px]" aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-48">
            <DropdownMenuItem asChild className="sm:hidden">
              <Link href={href(lang, "premium")} aria-current={active === "premium" ? "page" : undefined} className="font-extrabold text-brand-text">Premium</Link>
            </DropdownMenuItem>
            {NAV.map(([label, r]) => (
              <DropdownMenuItem key={r} asChild>
                <Link href={href(lang, r)} aria-current={r === active ? "page" : undefined} className="font-bold">{t(label)}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
