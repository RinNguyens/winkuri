/**
 * Âm thanh của Winkuri: tổng hợp bằng Web Audio, không tải tệp nào.
 * - Chỉ kêu sau khi người xem đã chạm hoặc bấm phím (trình duyệt cũng bắt vậy), nên lúc mở trang luôn im.
 * - Tắt/bật bằng nút loa ở đầu trang, nhớ trong localStorage.
 * - Mỗi tiếng có thời gian chờ riêng và có trần số tiếng cùng lúc, để đống mặt va nhau không thành tiếng ồn.
 */

export type Sfx =
  | "tap" | "pop" | "boing" | "bump" | "babble" | "ding" | "on" | "off" | "whoosh" | "drop"
  | "sparkle" | "notify" | "save" | "dark" | "light" | "open" | "close";

const KEY = "winkuri:sound";
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuf: AudioBuffer | null = null;
let unlocked = false;
let muted = false;
let voices = 0;
const MAX_VOICES = 14;
const last: Partial<Record<Sfx, number>> = {};
// Khoảng nghỉ tối thiểu giữa hai lần cùng một tiếng (ms).
const GAP: Partial<Record<Sfx, number>> = { bump: 45, pop: 30, tap: 25, babble: 120, notify: 400 };
const subs = new Set<() => void>();

if (typeof window !== "undefined") {
  try { muted = localStorage.getItem(KEY) === "off"; } catch {}
}

export const isMuted = () => muted;
export function setMuted(m: boolean) {
  muted = m;
  try { localStorage.setItem(KEY, m ? "off" : "on"); } catch {}
  subs.forEach((f) => f());
}
export function subscribe(f: () => void) { subs.add(f); return () => { subs.delete(f); }; }

/** Gọi trong một cử chỉ của người dùng: tạo (hoặc đánh thức) AudioContext. */
export function unlock() {
  if (typeof window === "undefined") return;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.55;
    // Nén nhẹ để nhiều tiếng chồng lên không bị vỡ.
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.ratio.value = 4;
    master.connect(comp).connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  unlocked = true;
}

const jit = (v: number, k = 0.08) => v * (1 + (Math.random() * 2 - 1) * k);

function noise(c: AudioContext) {
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate * 0.6, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = c.createBufferSource();
  s.buffer = noiseBuf;
  return s;
}

/** Một nốt: dao động + đường bao âm lượng. f là tần số đầu, f2 (nếu có) là tần số cuối. */
function tone(c: AudioContext, out: AudioNode, o: {
  t?: number; type?: OscillatorType; f: number; f2?: number; dur: number; vol: number; attack?: number; curve?: "exp" | "lin"; vib?: [number, number];
}) {
  const t0 = c.currentTime + (o.t ?? 0);
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(o.f, t0);
  if (o.f2) {
    if (o.curve === "lin") osc.frequency.linearRampToValueAtTime(o.f2, t0 + o.dur);
    else osc.frequency.exponentialRampToValueAtTime(o.f2, t0 + o.dur);
  }
  if (o.vib) {
    const lfo = c.createOscillator(), lg = c.createGain();
    lfo.frequency.value = o.vib[0]; lg.gain.value = o.vib[1];
    lfo.connect(lg).connect(osc.frequency);
    lfo.start(t0); lfo.stop(t0 + o.dur + 0.05);
  }
  const a = o.attack ?? 0.005;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(o.vol, t0 + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
  osc.connect(g).connect(out);
  osc.start(t0);
  osc.stop(t0 + o.dur + 0.02);
  return osc;
}

/** Tiếng xì: nhiễu qua bộ lọc dải, tần số lọc trượt từ f tới f2. */
function hiss(c: AudioContext, out: AudioNode, o: { t?: number; f: number; f2: number; q?: number; dur: number; vol: number; type?: BiquadFilterType }) {
  const t0 = c.currentTime + (o.t ?? 0);
  const s = noise(c);
  const bp = c.createBiquadFilter();
  bp.type = o.type ?? "bandpass"; bp.Q.value = o.q ?? 1.2;
  bp.frequency.setValueAtTime(o.f, t0);
  bp.frequency.exponentialRampToValueAtTime(o.f2, t0 + o.dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(o.vol, t0 + o.dur * 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
  s.connect(bp).connect(g).connect(out);
  s.start(t0, Math.random() * 0.2);
  s.stop(t0 + o.dur + 0.02);
  return s;
}

type Opt = { vol?: number; pitch?: number; n?: number };

const DEF: Record<Sfx, (c: AudioContext, out: AudioNode, o: Required<Opt>) => AudioScheduledSourceNode> = {
  // Nút thường: một tiếng "tách" mềm.
  tap: (c, out, o) => tone(c, out, { type: "triangle", f: jit(620, 0.04) * o.pitch, f2: 420 * o.pitch, dur: 0.06, vol: 0.16 * o.vol }),
  // Mặt mới bung ra: bong bóng nổ, cao thấp ngẫu nhiên.
  pop: (c, out, o) => tone(c, out, { f: jit(340, 0.2) * o.pitch, f2: jit(1100, 0.15) * o.pitch, dur: 0.09, vol: 0.22 * o.vol, attack: 0.003 }),
  // Chọc một mặt: "boing" lò xo.
  boing: (c, out, o) => tone(c, out, { f: jit(170) * o.pitch, f2: jit(480) * o.pitch, dur: 0.32, vol: 0.26 * o.vol, vib: [26, 38], curve: "lin" }),
  // Mặt rơi chạm đất hay va nhau: tiếng "bộp" trầm, mặt to thì trầm hơn.
  bump: (c, out, o) => {
    hiss(c, out, { f: 900, f2: 200, dur: 0.05, vol: 0.06 * o.vol, type: "lowpass", q: 0.7 });
    return tone(c, out, { f: jit(150, 0.12) * o.pitch, f2: 55 * o.pitch, dur: 0.11, vol: 0.32 * o.vol, attack: 0.002 });
  },
  // Bong bóng nói: lí nhí vài âm tiết như tiếng thú bông.
  babble: (c, out, o) => {
    const lp = c.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 2200;
    lp.connect(out);
    const base = jit(560, 0.15) * o.pitch;
    let src: OscillatorNode | null = null;
    for (let i = 0; i < o.n; i++) {
      const f = base * (0.85 + Math.random() * 0.5);
      src = tone(c, lp, { t: i * 0.068, type: "square", f, f2: f * (Math.random() < 0.5 ? 0.85 : 1.15), dur: 0.05, vol: 0.05 * o.vol, attack: 0.004 });
    }
    return src!;
  },
  // Đã chép: hai nốt "ting ting".
  ding: (c, out, o) => {
    tone(c, out, { f: 1046 * o.pitch, dur: 0.25, vol: 0.14 * o.vol });
    return tone(c, out, { t: 0.07, f: 1568 * o.pitch, dur: 0.38, vol: 0.13 * o.vol });
  },
  on: (c, out, o) => tone(c, out, { type: "triangle", f: 480 * o.pitch, f2: 860 * o.pitch, dur: 0.09, vol: 0.17 * o.vol }),
  off: (c, out, o) => tone(c, out, { type: "triangle", f: 820 * o.pitch, f2: 440 * o.pitch, dur: 0.09, vol: 0.15 * o.vol }),
  // Xáo mặt: luồng gió quét lên.
  whoosh: (c, out, o) => hiss(c, out, { f: 350, f2: 2600, dur: 0.38, vol: 0.2 * o.vol, q: 1.6 }),
  // Thả lại từ trên: còi trượt xuống.
  drop: (c, out, o) => {
    hiss(c, out, { f: 2400, f2: 500, dur: 0.45, vol: 0.06 * o.vol });
    return tone(c, out, { f: 1300 * o.pitch, f2: 280 * o.pitch, dur: 0.5, vol: 0.12 * o.vol, vib: [7, 14] });
  },
  // Đổi mặt trong tiêu đề: rắc kim tuyến.
  sparkle: (c, out, o) => {
    let s: OscillatorNode | null = null;
    [1319, 1568, 2093, 2637].forEach((f, i) => { s = tone(c, out, { t: i * 0.045, type: "triangle", f: f * o.pitch, dur: 0.22, vol: 0.08 * o.vol }); });
    return s!;
  },
  // Tin nhắn mới trong "Một chuyện, năm tính nết".
  notify: (c, out, o) => {
    tone(c, out, { f: 880 * o.pitch, dur: 0.18, vol: 0.12 * o.vol });
    return tone(c, out, { t: 0.1, f: 1318 * o.pitch, dur: 0.32, vol: 0.12 * o.vol });
  },
  // Tải xuống (SVG, PNG, zip): bốn nốt đi lên.
  save: (c, out, o) => {
    let s: OscillatorNode | null = null;
    [523, 659, 784, 1046].forEach((f, i) => { s = tone(c, out, { t: i * 0.06, type: "triangle", f: f * o.pitch, dur: 0.2, vol: 0.12 * o.vol }); });
    return s!;
  },
  dark: (c, out, o) => {
    tone(c, out, { type: "triangle", f: 660 * o.pitch, dur: 0.08, vol: 0.12 * o.vol });
    return tone(c, out, { t: 0.06, type: "triangle", f: 392 * o.pitch, dur: 0.16, vol: 0.12 * o.vol });
  },
  light: (c, out, o) => {
    tone(c, out, { type: "triangle", f: 392 * o.pitch, dur: 0.08, vol: 0.12 * o.vol });
    return tone(c, out, { t: 0.06, type: "triangle", f: 784 * o.pitch, dur: 0.16, vol: 0.12 * o.vol });
  },
  // Mở/đóng (FAQ, menu).
  open: (c, out, o) => tone(c, out, { type: "sine", f: 300 * o.pitch, f2: 620 * o.pitch, dur: 0.12, vol: 0.16 * o.vol }),
  close: (c, out, o) => tone(c, out, { type: "sine", f: 620 * o.pitch, f2: 300 * o.pitch, dur: 0.12, vol: 0.14 * o.vol }),
};

/** Phát một tiếng. Không làm gì nếu đang tắt tiếng, chưa có cử chỉ nào, hoặc tab đang ẩn. */
export function play(name: Sfx, opt: Opt = {}) {
  // Ngay cú bấm đầu tiên AudioContext còn đang "resume", vẫn xếp lịch được: tiếng sẽ phát khi nó chạy.
  if (muted || !unlocked || !ctx || !master || ctx.state === "closed") return;
  if (typeof document !== "undefined" && document.hidden) return;
  if (voices >= MAX_VOICES) return;
  const now = performance.now();
  const gap = GAP[name];
  if (gap && now - (last[name] ?? -1e9) < gap) return;
  last[name] = now;
  const o = { vol: Math.max(0, Math.min(1.5, opt.vol ?? 1)), pitch: opt.pitch ?? 1, n: Math.max(1, Math.min(7, opt.n ?? 3)) };
  try {
    const src = DEF[name](ctx, master, o);
    voices++;
    src.onended = () => { voices--; };
  } catch {}
}

/** Số âm tiết lí nhí cho một câu nói: theo độ dài, từ 2 tới 6. */
export const syllables = (text: string) => Math.max(2, Math.min(6, Math.round(text.length / 5)));
