"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/** Viên "npm i winkuri" có nút sao chép. */
export function NpmPill({ label, className }: { label: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className={cn("inline-flex h-[46px] items-center gap-3 rounded-full bg-surf pr-1.5 pl-[18px] shadow-[0_0_0_1px_var(--w-line),0_2px_8px_rgba(0,0,0,.06)]", className)}>
      <code className="font-mono text-sm font-medium text-ink">
        npm i <span className="text-brand-text">winkuri</span>
      </code>
      <button
        type="button"
        aria-label={label}
        data-sfx="ding"
        onClick={() => {
          navigator.clipboard?.writeText("npm i winkuri").catch(() => {});
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        }}
        className="grid size-[34px] place-items-center rounded-full bg-sunk text-ink2 transition-colors hover:text-ink"
      >
        {done ? <Check className="size-[15px]" aria-hidden="true" /> : <Copy className="size-[15px]" aria-hidden="true" />}
      </button>
    </div>
  );
}
