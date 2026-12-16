"use client";
import { useEffect, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isMuted, play, setMuted, subscribe, unlock, type Sfx } from "@/lib/sfx";

/**
 * Gắn một lần ở layout: mở khoá âm thanh ở cử chỉ đầu tiên, và cho mọi nút một tiếng mặc định.
 * - data-sfx="ding" (hay tên tiếng khác) trên nút hoặc cha của nó: phát tiếng đó.
 * - data-sfx="none": im, vì thành phần tự phát tiếng của mình.
 * - Không có data-sfx: công tắc kêu on/off, nút mở rộng kêu open/close, nút và liên kết còn lại kêu "tap".
 */
export function SoundFx() {
  useEffect(() => {
    const wake = () => unlock();
    // Bắt ở pha capture, trước khi React đổi trạng thái, để đọc được aria-checked/aria-expanded cũ.
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t || !t.closest) return;
      const tagged = t.closest<HTMLElement>("[data-sfx]");
      const el = t.closest<HTMLElement>("button, a[href], [role=switch], [role=tab], [role=menuitem], summary");
      // data-sfx chỉ có hiệu lực khi nó nằm trên chính nút hoặc bọc ngoài nút đó.
      if (tagged && (!el || tagged.contains(el))) {
        const name = tagged.dataset.sfx as Sfx | "none";
        if (name !== "none") play(name);
        return;
      }
      if (!el || (el as HTMLButtonElement).disabled || el.getAttribute("aria-disabled") === "true") return;
      if (el.getAttribute("role") === "switch") return play(el.getAttribute("aria-checked") === "true" ? "off" : "on");
      const ex = el.getAttribute("aria-expanded");
      if (ex !== null) return play(ex === "true" ? "close" : "open");
      if (el.getAttribute("aria-pressed") === "true") return play("tap", { pitch: 0.85, vol: 0.6 });
      play("tap", { pitch: el.tagName === "A" ? 0.9 : 1 });
    };
    // Điện thoại chỉ cho phát tiếng ở pointerup/touchend, máy tính thì từ pointerdown: nghe cả ba.
    const WAKE = ["pointerdown", "pointerup", "touchend", "keydown"] as const;
    WAKE.forEach((ev) => window.addEventListener(ev, wake, true));
    document.addEventListener("click", onClick, true);
    return () => {
      WAKE.forEach((ev) => window.removeEventListener(ev, wake, true));
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}

/** Nút loa ở đầu trang: bật/tắt toàn bộ âm thanh, nhớ cho lần sau. */
export function SoundToggle({ labels }: { labels: { mute: string; unmute: string } }) {
  const muted = useSyncExternalStore(subscribe, isMuted, () => false);
  return (
    <button
      type="button"
      data-sfx="none"
      aria-pressed={!muted}
      aria-label={muted ? labels.unmute : labels.mute}
      title={muted ? labels.unmute : labels.mute}
      onClick={() => {
        if (muted) { setMuted(false); unlock(); play("on"); }
        else { play("off"); setMuted(true); }
      }}
      className="grid size-[38px] place-items-center rounded-full text-ink2 transition-colors hover:bg-sunk hover:text-ink"
    >
      {muted
        ? <VolumeX className="size-[17px]" strokeWidth={2} aria-hidden="true" />
        : <Volume2 className="size-[17px]" strokeWidth={2} aria-hidden="true" />}
    </button>
  );
}
