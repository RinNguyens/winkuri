"use client";
import { useEffect, useRef } from "react";

/**
 * Vùng mà con ngươi (.pk-pupil) bên trong nhìn theo con trỏ.
 * Đặt --mx/--my (−1…1) lên chính phần tử này; con trỏ đứng yên quá 2,4 giây thì mắt tự đảo quanh.
 * `faceSelector` chọn phần tử làm tâm nhìn (mặc định là chính vùng này). `global` nghe con trỏ trên cả trang.
 */
export function PointerEyes({
  as: Tag = "div",
  faceSelector,
  global = false,
  className,
  style,
  children,
  ...rest
}: {
  as?: React.ElementType;
  faceSelector?: string;
  global?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    // Giảm chuyển động: mắt vẫn nhìn theo con trỏ (người dùng tự điều khiển), nhưng không trôi mượt và không tự đảo.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0, y = 0, tx = 0, ty = 0, last = -1e9, raf = 0;
    const onMove = (e: PointerEvent) => {
      const el = (faceSelector && root.querySelector<HTMLElement>(faceSelector)) || root;
      const r = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 420));
      ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 320));
      last = performance.now();
      if (reduce) { root.style.setProperty("--mx", tx.toFixed(3)); root.style.setProperty("--my", ty.toFixed(3)); }
    };
    const target: HTMLElement | Window = global ? window : root;
    target.addEventListener("pointermove", onMove as EventListener);
    if (reduce) return () => target.removeEventListener("pointermove", onMove as EventListener);
    const tick = (t: number) => {
      if (t - last > 2400) { tx = Math.sin(t / 1900) * 0.7; ty = Math.sin(t / 1300) * 0.45; }
      x += (tx - x) * 0.09; y += (ty - y) * 0.09;
      root.style.setProperty("--mx", x.toFixed(3));
      root.style.setProperty("--my", y.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); target.removeEventListener("pointermove", onMove as EventListener); };
  }, [faceSelector, global]);
  return <Tag ref={ref} className={className} style={style} {...rest}>{children}</Tag>;
}
