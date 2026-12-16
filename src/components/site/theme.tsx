"use client";
import { ThemeProvider as NextThemes, useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { play } from "@/lib/sfx";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemes attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemes>
  );
}

export function ThemeToggle({ labels }: { labels: { toDark: string; toLight: string } }) {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      data-sfx="none"
      onClick={() => { play(dark ? "light" : "dark"); setTheme(dark ? "light" : "dark"); }}
      className="grid size-[38px] place-items-center rounded-full text-ink2 transition-colors hover:bg-sunk hover:text-ink"
    >
      {/* Hai biểu tượng cùng có mặt, CSS chọn cái nào hiện, nên không lệch khi hydrate. */}
      <Moon className="size-[17px] dark:hidden" strokeWidth={2} aria-hidden="true" />
      <Sun className="hidden size-[17px] dark:block" strokeWidth={2} aria-hidden="true" />
      <span className="sr-only dark:hidden">{labels.toDark}</span>
      <span className="sr-only hidden dark:inline">{labels.toLight}</span>
    </button>
  );
}
