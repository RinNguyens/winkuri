"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Khung vẽ cố định (vd. 600×352 của ảnh đầu trang) tự thu nhỏ theo bề rộng có được.
 * Trước khi đo xong, màn hẹp dùng tỉ lệ tạm 0,55 để khỏi tràn ngang.
 */
export function ScaleBox({
  w,
  h,
  className,
  children,
  ...rest
}: { w: number; h: number; className?: string; children: React.ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setS(Math.min(1, el.clientWidth / w)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} className={cn("relative w-full", className)} style={{ maxWidth: w, aspectRatio: `${w} / ${h}` }} {...rest}>
      <div
        className={cn("absolute top-0 left-0 origin-top-left", s === null && "max-sm:scale-[0.55]")}
        style={{ width: w, height: h, transform: s === null ? undefined : `scale(${s})` }}
      >
        {children}
      </div>
    </div>
  );
}
