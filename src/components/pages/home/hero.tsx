"use client";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { NpmPill } from "@/components/site/npm-pill";
import { play, syllables } from "@/lib/sfx";
import type { Face, InitBody } from "./data";

/** Chữ của hero, đã dịch ở phía máy chủ. */
export type HeroText = {
  badge: string; badgeHref: string; badgeSrc: string; line1: string; every: string; temper: string; faceName: string; faceSwap: string; heading: string; meet: string; lede: string;
  docs: string; docsHref: string; copy: string; hint: string; count: string; more: string; shuffle: string; redrop: string; poke: string;
};

type Body = Face & { id: number; s: number; t0: string; r0: string };
type Sim = { x: number; y: number; vx: number; vy: number; r: number; s: number; a: number; va: number; sq: number; die: number; rt: number };
type Say = { id: number; text: string } | null;

const SIZES = [72, 80, 88, 96, 104, 112];
// Tối đa 60 mặt từ 1024px trở lên; màn hẹp ít hơn theo bề rộng (tối thiểu 36) để đống không lấp hết chữ.
const MAX_LIVE = 60;
const maxLive = (w: number) => (w >= 1024 ? MAX_LIVE : Math.max(36, Math.round((MAX_LIVE * w) / 1440)));
// Xoay: chặn tốc độ quay và kéo mặt dần về thẳng đứng, để mặt lăn nhẹ chứ không quay tít.
const SPIN_MAX = 2.2; // rad/s, khoảng 125°/s
const SPIN_KICK = 1.6; // độ quay ngẫu nhiên khi mới rơi ra hoặc bị chọc
const restTilt = () => (Math.random() - 0.5) * 0.4; // mỗi mặt nằm nghiêng nhẹ một chút (±11°) cho tự nhiên
// Đống càng đông thì mặt mới rơi ra càng nhỏ, để 100 mặt vẫn nằm dưới hàng nút.
const crowdK = (n: number) => Math.max(0.62, 1 - Math.max(0, n - 40) * 0.0065);
const rnd = <X,>(a: X[]) => a[Math.floor(Math.random() * a.length)];

// Mặt trong tiêu đề chỉ lấy từ các bộ nhân vật: chúng vẽ mắt cùng một kiểu (lòng mắt cắt theo khung -ceL/-ceR),
// nên bọc phần bên trong khung là con ngươi đi theo con trỏ được. Các bộ phong cách vẽ mắt mỗi bộ một kiểu.
const HEAD_SETS = /\/faces\/(cast|people|anime|chibi)\//;
const SVG_NS = "http://www.w3.org/2000/svg";
const headSvg = new Map<string, Promise<string>>();
/** Tải SVG của một mặt rồi chèn thẳng vào trang, bọc lòng mắt trong .pk-pupil để nó nhìn theo --mx/--my. */
function loadHead(src: string): Promise<string> {
  let p = headSvg.get(src);
  if (!p) {
    p = fetch(src).then((r) => r.text()).then((text) => {
      const doc = new DOMParser().parseFromString(text, "image/svg+xml");
      const root = doc.documentElement;
      root.querySelector("title")?.remove();
      root.removeAttribute("role");
      root.setAttribute("aria-hidden", "true");
      root.setAttribute("style", "display:block;width:100%;height:100%;overflow:visible");
      root.querySelectorAll('g[clip-path$="-ceL)"], g[clip-path$="-ceR)"]').forEach((eye) => {
        const pupil = doc.createElementNS(SVG_NS, "g");
        pupil.setAttribute("class", "pk-pupil");
        while (eye.firstChild) pupil.appendChild(eye.firstChild);
        eye.appendChild(pupil);
      });
      return new XMLSerializer().serializeToString(root);
    });
    p.catch(() => headSvg.delete(src));
    headSvg.set(src, p);
  }
  return p;
}

// Cỡ mặt theo bề rộng: màn hẹp thì mặt nhỏ lại để đống không lấp hết chữ.
const sizeK = (w: number) => (w >= 1024 ? 1 : Math.max(0.6, w / 1024));

const GRID = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" />
  </svg>
);
const HAND = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 11V5a2 2 0 1 1 4 0v5M13 10V8a2 2 0 1 1 4 0v4M17 11a2 2 0 1 1 4 0v3a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.4L4.5 14a2 2 0 0 1 3.3-2.2L9 13" />
  </svg>
);

/**
 * Hero: đống mặt rơi xuống chồng lên nhau (chuyển nguyên thuật toán physjs.py).
 * Bấm nền: 4–5 bạn mới bung ra; chọc một mặt: mặt đó nảy lên và đẻ thêm bạn; con ngươi Kiều Anh nhìn theo con trỏ.
 */
export function Hero({ L, init, pool, hello, says, chat, svg }: {
  L: HeroText; init: InitBody[]; pool: Face[][]; hello: string[]; says: string[]; chat: string[]; svg: string;
}) {
  const [bodies, setBodiesState] = useState<Body[]>(() =>
    init.map((b) => ({ id: b.id, src: b.src, name: b.name, s: b.s, t0: `translate(${b.x0 - b.s / 2}px, ${b.y0 - b.s / 2}px)`, r0: `rotate(${b.a0 || 0}deg)` })),
  );
  const [say, setSayState] = useState<Say>(null);

  const rootRef = useRef<HTMLElement>(null);
  const faceRef = useRef<HTMLButtonElement>(null);
  // Mặt trong tiêu đề: HTML đầu là Kiều Anh (SVG sống), vào trang thì đổi sang một bạn ngẫu nhiên.
  const [hf, setHf] = useState<(Face & { svg: string }) | null>(null);
  const [hfShow, setHfShow] = useState(false);
  const [hfSay, setHfSay] = useState("");
  const hfT = useRef<ReturnType<typeof setTimeout> | 0>(0);
  const fxRef = useRef<HTMLDivElement>(null);
  // Trạng thái vật lý sống ngoài React; React chỉ biết danh sách mặt và câu đang nói.
  const E = useRef({
    bodies: [] as Body[], say: null as Say, sim: new Map<number, Sim>(), els: {} as Record<number, HTMLButtonElement>,
    refs: {} as Record<number, (el: HTMLButtonElement | null) => void>, nextId: 1000, W: 1440, F: 934, k: 1, reduce: false, sayT: 0 as ReturnType<typeof setTimeout> | 0,
  }).current;
  E.bodies = bodies;
  E.say = say;

  const setBodies = useCallback((b: Body[]) => { E.bodies = b; setBodiesState(b); }, [E]);
  const pick = useCallback(() => rnd(rnd(pool)), [pool]);

  // Tải xong ảnh mới đổi, để chữ không hụt một ô trống.
  const headPool = useMemo(() => pool.flat().filter((f) => HEAD_SETS.test(f.src)), [pool]);
  const swapHead = useCallback((show: boolean) => {
    let f = rnd(headPool);
    for (let i = 0; i < 6 && f.src === hf?.src; i++) f = rnd(headPool);
    // Tải xong SVG mới đổi, để chữ không hụt một ô trống. Lỗi mạng thì giữ mặt cũ.
    loadHead(f.src).then((svg) => {
      setHf({ ...f, svg });
      if (!show) return;
      setHfShow(true);
      setHfSay(L.meet.replace("{n}", f.name));
      clearTimeout(hfT.current || undefined);
      hfT.current = setTimeout(() => setHfShow(false), 1600);
    }, () => {});
  }, [headPool, hf, L.meet]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { swapHead(false); return () => clearTimeout(hfT.current || undefined); }, []);

  const measure = useCallback(() => {
    const r = rootRef.current?.getBoundingClientRect();
    if (!r) return;
    E.W = r.width; E.F = r.height - 6;
  }, [E]);

  const speak = useCallback((id: number, text: string, ms: number, vol = 1) => {
    E.say = { id, text };
    const o = E.sim.get(id);
    play("babble", { n: syllables(text), vol, pitch: o ? 44 / o.r : 1 });
    setSayState(E.say);
    clearTimeout(E.sayT || undefined);
    E.sayT = setTimeout(() => { E.say = null; setSayState(null); }, ms);
  }, [E]);

  const step = useCallback((h: number) => {
    const Ls = Array.from(E.sim.values());
    const W = E.W || 1440, F = E.F || 934;
    for (const o of Ls) {
      if (o.die) continue;
      o.vy += 2400 * h; o.vx *= 0.9995;
      // Lò xo nhẹ kéo về thẳng đứng, cộng ma sát quay.
      // Lò xo tuyến tính theo góc đã quy về (-π, π]: mặt lộn ngược cũng được kéo về, không kẹt ở 180°.
      o.va += (-(o.a - o.rt) * 10 - o.va * 3) * h;
      if (o.va > SPIN_MAX) o.va = SPIN_MAX; else if (o.va < -SPIN_MAX) o.va = -SPIN_MAX;
      o.x += o.vx * h; o.y += o.vy * h; o.a += o.va * h;
      if (o.a > Math.PI) o.a -= 2 * Math.PI; else if (o.a < -Math.PI) o.a += 2 * Math.PI;
    }
    for (let it = 0; it < 3; it++) {
      for (let i = 0; i < Ls.length; i++) {
        const a = Ls[i];
        if (a.die) continue;
        for (let j = i + 1; j < Ls.length; j++) {
          const b = Ls[j];
          if (b.die) continue;
          const dx = b.x - a.x, dy = b.y - a.y, m = a.r + b.r, d2 = dx * dx + dy * dy;
          if (d2 >= m * m || d2 === 0) continue;
          const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ov = m - d;
          const ma = a.r * a.r, mb = b.r * b.r, tot = ma + mb;
          a.x -= nx * ov * mb / tot; a.y -= ny * ov * mb / tot;
          b.x += nx * ov * ma / tot; b.y += ny * ov * ma / tot;
          if (it === 0) {
            const rvx = b.vx - a.vx, rvy = b.vy - a.vy, vn = rvx * nx + rvy * ny;
            if (vn < 0) {
              const jn = -1.15 * vn / (1 / ma + 1 / mb);
              a.vx -= jn * nx / ma; a.vy -= jn * ny / ma; b.vx += jn * nx / mb; b.vy += jn * ny / mb;
              const tx = -ny, ty = nx, vt = rvx * tx + rvy * ty, jt = -vt * 0.08 / (1 / ma + 1 / mb);
              a.vx -= jt * tx / ma; a.vy -= jt * ty / ma; b.vx += jt * tx / mb; b.vy += jt * ty / mb;
              a.va += vt * 0.0006; b.va -= vt * 0.0006;
              if (vn < -700) { a.sq = Math.max(a.sq, 0.5); b.sq = Math.max(b.sq, 0.5); play("bump", { vol: Math.min(0.7, -vn / 3000), pitch: 46 / Math.max(a.r, b.r) }); }
            }
          }
        }
      }
      for (const o of Ls) {
        if (o.die) continue;
        if (o.x < o.r) { o.x = o.r; o.vx = Math.abs(o.vx) * 0.35; }
        if (o.x > W - o.r) { o.x = W - o.r; o.vx = -Math.abs(o.vx) * 0.35; }
        if (o.y > F - o.r) {
          o.y = F - o.r;
          if (o.vy > 0) {
            if (o.vy > 600) { o.sq = Math.min(1, Math.max(o.sq, o.vy / 2600)); play("bump", { vol: Math.min(1, o.vy / 2400), pitch: 40 / o.r }); }
            o.vy *= -0.28;
            if (Math.abs(o.vy) < 40) o.vy = 0;
          }
          // Chạm đất: lăn theo một phần vận tốc ngang, không lăn tròn hẳn.
          o.vx *= 0.985;
          // Chỉ ở vòng đầu, để lò xo dựng thẳng vẫn thắng được ma sát với đất.
          if (it === 0) o.va += ((o.vx / o.r) * 0.35 - o.va) * 0.08;
        }
      }
    }
  }, [E]);

  // Viết vị trí vào DOM; mặt đang "chết" thì thu nhỏ dần rồi bỏ khỏi danh sách.
  const write = useCallback(() => {
    const gone: number[] = [];
    for (const [id, o] of E.sim) {
      if (o.die) { o.die += 0.06; if (o.die >= 1) { gone.push(id); continue; } }
      o.sq *= 0.86;
      const el = E.els[id];
      if (!el) continue;
      const k = o.die ? 1 - o.die : 1;
      el.style.transform = "translate(" + (o.x - o.s / 2).toFixed(1) + "px, " + (o.y - o.s / 2).toFixed(1) + "px)";
      const im = el.firstElementChild as HTMLElement | null;
      if (im) im.style.transform = "rotate(" + (o.a * 57.3).toFixed(1) + "deg) scale(" + ((1 + 0.24 * o.sq) * k).toFixed(3) + ", " + ((1 - 0.2 * o.sq) * k).toFixed(3) + ")";
    }
    if (gone.length) {
      gone.forEach((id) => { E.sim.delete(id); delete E.refs[id]; });
      setBodies(E.bodies.filter((b) => E.sim.has(b.id)));
    }
  }, [E, setBodies]);

  const settleNow = useCallback(() => {
    for (let k = 0; k < 900; k++) step(1 / 180);
    for (const o of E.sim.values()) { o.vx = 0; o.vy = 0; o.va = 0; o.sq = 0; }
    write();
  }, [E, step, write]);

  const makeBody = useCallback((x: number, y: number, vx: number, vy: number): Body => {
    const p = pick();
    let live = 0;
    for (const o of E.sim.values()) if (!o.die) live++;
    const s = Math.round(rnd(SIZES) * E.k * crowdK(live));
    const id = E.nextId++;
    E.sim.set(id, { x, y, vx, vy, r: s * 0.42, s, a: 0, va: (Math.random() - 0.5) * 2 * SPIN_KICK, sq: 0, die: 0, rt: restTilt() });
    return { id, src: p.src, name: p.name, s, t0: `translate(${x - s / 2}px, ${y - s / 2}px)`, r0: "rotate(0deg)" };
  }, [E, pick]);

  const spawnAt = useCallback((x: number, y: number, spread: number, keep: number) => {
    const n = Math.random() < 0.5 ? 4 : 5;
    const add: Body[] = [];
    for (let k = 0; k < n; k++) {
      const ang = -Math.PI / 2 + (k - (n - 1) / 2) * 0.62 + (Math.random() - 0.5) * 0.25;
      const sp = 700 + Math.random() * 380;
      add.push(makeBody(x + Math.cos(ang) * spread, y, Math.cos(ang) * sp, Math.sin(ang) * sp));
    }
    add.forEach((b, k) => setTimeout(() => play("pop", { vol: 0.8, pitch: 0.9 + k * 0.08 }), k * 40));
    let list = E.bodies.concat(add);
    const live = list.filter((b) => { const s = E.sim.get(b.id); return s && !s.die; });
    let extra = live.length - maxLive(E.W || 1440);
    for (const b of live) {
      if (extra <= 0) break;
      if (b.id === keep) continue;
      const s = E.sim.get(b.id)!;
      // Khi tắt chuyển động thì bỏ ngay, không có khung hình nào để thu nhỏ dần.
      if (E.reduce) E.sim.delete(b.id); else s.die = 0.001;
      extra--;
    }
    if (E.reduce) list = list.filter((b) => E.sim.has(b.id));
    setBodies(list);
    if (E.reduce) settleNow();
    return add;
  }, [E, makeBody, setBodies, settleNow]);

  const spawnFrom = useCallback((id: number) => {
    const o = E.sim.get(id);
    if (!o) return;
    o.sq = 1; o.vy -= 420; o.va += (Math.random() - 0.5) * 2 * SPIN_KICK;
    play("boing", { pitch: 44 / o.r });
    spawnAt(o.x, o.y - o.r * 0.5, o.r * 0.4, id);
    speak(id, rnd(says), 1400);
  }, [E, spawnAt, speak, says]);

  const tap = useCallback((x: number, y: number) => {
    const add = spawnAt(x, Math.min(y, (E.F || 934) - 60), 10, -1);
    const b = rnd(add);
    speak(b.id, rnd(hello) + " " + b.name + "!", 1600);
    const fx = fxRef.current;
    // Giảm chuyển động: CSS cho vòng chỉ mờ đi tại chỗ, không loang ra.
    if (fx) {
      const d = document.createElement("span");
      d.className = "hm-tap"; d.style.left = x + "px"; d.style.top = y + "px";
      fx.appendChild(d);
      setTimeout(() => d.remove(), 700);
    }
  }, [E, spawnAt, speak, hello]);

  const shuffle = () => {
    setBodies(E.bodies.map((b) => { const p = pick(); return { ...b, src: p.src, name: p.name }; }));
    for (const o of E.sim.values()) { if (!o.die) { o.vy -= 520 + Math.random() * 260; o.va += (Math.random() - 0.5) * 2 * SPIN_KICK; o.sq = 0.6; } }
    if (E.reduce) settleNow();
  };
  const more = () => {
    const live = E.bodies.filter((b) => { const s = E.sim.get(b.id); return s && !s.die; });
    if (!live.length) return;
    let best = live[0];
    for (const b of live) if (E.sim.get(b.id)!.y < E.sim.get(best.id)!.y) best = b;
    spawnFrom(best.id);
  };
  const redrop = () => {
    const list = Array.from(E.sim.values()).filter((o) => !o.die).sort((a, b) => b.y - a.y);
    list.forEach((o, i) => { o.y = -o.s - i * 48 - Math.random() * 30; o.vy = 0; o.vx = (Math.random() - 0.5) * 120; o.va = (Math.random() - 0.5) * 2 * SPIN_KICK; });
    if (E.reduce) settleNow();
  };

  const refFor = (id: number) => {
    if (!E.refs[id]) E.refs[id] = (el) => { if (el) E.els[id] = el; else delete E.els[id]; };
    return E.refs[id];
  };

  // Khi tắt chuyển động không có vòng lặp: mặt mới gắn vào DOM thì viết vị trí đã xếp ngay.
  useLayoutEffect(() => { if (E.reduce && E.sim.size) write(); }, [bodies, E, write]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    E.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onTap = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t || !root.contains(t)) return;
      if (t.closest("a, button, code, input, [data-notap]")) return;
      const r = root.getBoundingClientRect();
      tap(e.clientX - r.left, e.clientY - r.top);
    };
    root.addEventListener("click", onTap);
    measure();
    E.k = sizeK(E.W);
    const sx = (E.W || 1440) / 1440;
    // Mỗi lần vào trang là một đống mặt khác: giữ chỗ, đổi mặt.
    const fresh = init.map((b) => {
      const p = pick();
      return { id: b.id, src: p.src, name: p.name, s: Math.round(b.s * E.k), t0: `translate(${b.x0 - b.s / 2}px, ${b.y0 - b.s / 2}px)`, r0: `rotate(${b.a0 || 0}deg)` };
    });
    setBodies(fresh);
    const order = init.slice().sort((a, b) => b.y0 - a.y0);
    order.forEach((b, i) => {
      const s = Math.round(b.s * E.k);
      E.sim.set(b.id, { x: b.x0 * sx, y: E.reduce ? b.y0 * (E.F / 934) : -s - i * 52 - Math.random() * 40, vx: (Math.random() - 0.5) * 80, vy: 0, r: s * 0.42, s, a: Math.atan2(Math.sin((b.a0 || 0) / 57.3), Math.cos((b.a0 || 0) / 57.3)), va: 0, sq: 0, die: 0, rt: restTilt() });
    });
    if (E.reduce) {
      settleNow();
      root.dataset.live = "";
      // Không có vòng lặp: mắt nhìn theo con trỏ ngay, không trôi và không tự đảo.
      const onLook = (e: PointerEvent) => {
        const r = (faceRef.current || root).getBoundingClientRect();
        root.style.setProperty("--mx", Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 420)).toFixed(3));
        root.style.setProperty("--my", Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 320)).toFixed(3));
      };
      root.addEventListener("pointermove", onLook);
      return () => { root.removeEventListener("click", onTap); root.removeEventListener("pointermove", onLook); clearTimeout(E.sayT || undefined); E.sim.clear(); delete root.dataset.live; };
    }
    write();
    let x = 0, y = 0, tx = 0, ty = 0, last = -1e9, frame = 0, prev = 0, nextChat = 4200, raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = (faceRef.current || root).getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 420));
      ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 320));
      last = performance.now();
    };
    root.addEventListener("pointermove", onMove);
    const tick = (t: number) => {
      const dt = Math.min(0.033, prev ? (t - prev) / 1000 : 1 / 60);
      prev = t;
      if (frame++ % 30 === 0) measure();
      if (t - last > 2400) { tx = Math.sin(t / 1900) * 0.7; ty = Math.sin(t / 1300) * 0.45; }
      x += (tx - x) * 0.09; y += (ty - y) * 0.09;
      root.style.setProperty("--mx", x.toFixed(3));
      root.style.setProperty("--my", y.toFixed(3));
      for (let k = 0; k < 3; k++) step(dt / 3);
      write();
      // HTML từ server xếp mặt sẵn ở dưới đáy; CSS giấu chúng cho tới khi vòng lặp đã đưa mặt lên trên đầu.
      // Đợi khung thứ hai, để lần React vẽ lại sau setBodies không kịp lộ đống mặt nằm sẵn.
      if (frame > 1 && root.dataset.live === undefined) root.dataset.live = "";
      // Thỉnh thoảng một mặt đang nằm yên buột miệng nói một câu.
      if (t > nextChat && !E.say) {
        const live = E.bodies.filter((b) => { const s = E.sim.get(b.id); return s && !s.die && Math.abs(s.vy) < 5; });
        if (live.length) speak(rnd(live).id, rnd(chat), 1800, 0.55);
        nextChat = t + 3800 + Math.random() * 3200;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(E.sayT || undefined);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("click", onTap);
      E.sim.clear();
      delete root.dataset.live;
    };
    // Chỉ chạy một lần khi gắn: các hàm trên đều ổn định theo dữ liệu đầu vào.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const btn = "pointer-events-auto h-8 cursor-pointer rounded-full border-0 bg-sunk px-3 text-[12.5px] font-extrabold text-ink";

  return (
    <section ref={rootRef} className="hm-hero relative -mt-[74px] min-h-[760px] cursor-pointer overflow-hidden bg-background sm:min-h-[940px]">
      <svg aria-hidden="true" viewBox="0 0 1440 170" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[170px] w-full">
        <path d="M0 70C160 30 300 90 470 62S760 18 940 54 1240 96 1440 46V170H0Z" fill="var(--w-hill)" />
      </svg>
      <div ref={fxRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]" />
      <div className="pointer-events-none absolute inset-0 z-[3]">
        {bodies.map((b) => {
          const on = !!(say && say.id === b.id);
          return (
            <button
              key={b.id}
              type="button"
              className="hm-body"
              data-sfx="none"
              tabIndex={-1}
              ref={refFor(b.id)}
              onClick={() => spawnFrom(b.id)}
              aria-label={L.poke + " " + b.name}
              style={{ width: b.s, height: b.s, zIndex: on ? 5 : 1, transform: b.t0 }}
            >
              <img src={b.src} alt="" style={{ transform: b.r0 }} />
              <span aria-hidden="true" className="hm-say" style={{ opacity: on ? 1 : 0, transform: `translateX(-50%) scale(${on ? 1 : 0.4})` }}>{on ? say!.text : ""}</span>
            </button>
          );
        })}
      </div>
      <div className="pointer-events-none relative z-[5] mx-auto flex max-w-[948px] flex-col items-center px-6 pt-[138px] pb-[220px] text-center sm:pt-[158px] sm:pb-[300px]">
        <Link
          href={L.badgeHref}
          className="pointer-events-auto inline-flex h-[34px] max-w-full items-center gap-2 rounded-full bg-sunk pr-3.5 pl-[5px] text-[13px] font-bold text-ink2 no-underline"
        >
          <img src={L.badgeSrc} alt="" className="size-[26px] flex-none" />
          <span className="truncate">{L.badge}</span>
          <span aria-hidden="true">→</span>
        </Link>
        <h1 aria-label={L.heading} className="mt-[26px] mb-0 font-display text-[clamp(40px,7.2vw,78px)] leading-[1.06] font-extrabold tracking-[-0.035em] text-ink">
          {L.line1}<br />{L.every}{" "}
          <button
            ref={faceRef}
            type="button"
            onClick={() => swapHead(true)}
            data-sfx="sparkle"
            aria-label={`${hf ? hf.name : L.faceName}. ${L.faceSwap}`}
            data-show={hfShow || undefined}
            className="hm-head pointer-events-auto relative mx-1 inline-block size-[1.3333em] cursor-pointer border-0 bg-transparent p-0 align-[-0.2564em]"
          >
            <span
              className="absolute inset-0"
              style={{ transform: "translate(calc(var(--mx, 0) * 3px), calc(var(--my, 0) * 2px)) rotate(-4deg)" }}
            >
              {hf ? (
                <span key={hf.src} className="hm-head-pop block size-full" dangerouslySetInnerHTML={{ __html: hf.svg }} />
              ) : (
                <span className="block size-full" dangerouslySetInnerHTML={{ __html: svg }} />
              )}
            </span>
            <span aria-hidden="true" className="hm-say hm-head-say">{hf ? hf.name : L.faceName}</span>
          </button>{" "}{L.temper}
        </h1>
        <span aria-live="polite" className="sr-only">{hfSay}</span>
        <p className="mt-5 mb-0 max-w-[560px] text-[17px] leading-[1.6] font-semibold text-ink2 sm:text-lg">{L.lede}</p>
        <div className="pointer-events-auto mt-[30px] flex flex-wrap items-center justify-center gap-2.5">
          <Link href={L.docsHref} className="inline-flex h-[46px] items-center gap-2 rounded-full bg-btn px-[22px] text-[15px] font-extrabold text-btn-ink no-underline hover:text-btn-ink">
            {GRID}{L.docs}
          </Link>
          <NpmPill label={L.copy} />
        </div>
        <div className="mt-[26px] flex flex-wrap items-center justify-center gap-2.5 text-[13px] font-bold text-ink2">
          <span className="inline-flex items-center gap-2">{HAND}{L.hint}</span>
          <span aria-live="polite" className="font-mono text-xs font-medium">{L.count.replace("{n}", String(bodies.length))}</span>
          <button type="button" data-sfx="none" onClick={more} className={btn}>{L.more}</button>
          <button type="button" data-sfx="whoosh" onClick={shuffle} className={btn}>{L.shuffle}</button>
          <button type="button" data-sfx="drop" onClick={redrop} className={btn}>{L.redrop}</button>
        </div>
      </div>
      <noscript><style>{".hm-hero .hm-body{visibility:visible!important}"}</style></noscript>
    </section>
  );
}
