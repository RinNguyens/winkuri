// Biểu tượng nhỏ vẽ tay của bản thiết kế. Phần lớn biểu tượng khác dùng lucide-react.
export function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.5-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
    </svg>
  );
}

const FINGERS: [number, number][] = [[8.2, 25.8], [12.9, 25.1], [51.1, 25.1], [55.8, 25.8]];

/** Dấu hình Lấp ló: bạn nhỏ cam ló đầu sau chữ w, tay bám hai đầu chữ. Khung 64, nét chữ theo currentColor. */
/** Id vùng cắt của bản có chuyển động. Mỗi trang chỉ có một logo động (khối chữ to ở chân trang). */
const DIP_CLIP = "pk-dip-clip";

function MarkParts({ small = false, motion = false }: { small?: boolean; motion?: boolean }) {
  const head = (
    <>
      <path d="M13 42C13 21 21.5 9.3 32 9.3s19 11.7 19 32.7z" fill="var(--w-acc)" />
      <g className={motion ? "pk-glance" : undefined}>
        <g className="pk-blink"><ellipse cx="25.5" cy="23.6" rx="3.8" ry="5" fill="#24201f" /></g>
        <g className="pk-blink"><ellipse cx="38.5" cy="23.6" rx="3.8" ry="5" fill="#24201f" /></g>
        {!small && (
          <>
            <circle cx="26.7" cy="21.2" r="1.4" fill="#fff" />
            <circle cx="39.7" cy="21.2" r="1.4" fill="#fff" />
          </>
        )}
      </g>
      {!small && (
        <>
          <ellipse cx="19.5" cy="30.5" rx="3" ry="1.8" fill="#ffb3a0" />
          <ellipse cx="44.5" cy="30.5" rx="3" ry="1.8" fill="#ffb3a0" />
        </>
      )}
    </>
  );
  return (
    <>
      {motion ? (
        // Đầu thụt xuống sau chữ w rồi ló lên lại; vùng cắt giữ mép dưới của đầu luôn nằm sau nét chữ.
        <>
          <clipPath id={DIP_CLIP}><rect x="-10" y="-20" width="84" height="62" /></clipPath>
          <g clipPath={`url(#${DIP_CLIP})`}><g className="pk-dip">{head}</g></g>
        </>
      ) : head}
      <path d="M10.5 30L20.5 55L32 37L43.5 55L53.5 30" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      {FINGERS.map(([cx, cy]) => (
        <ellipse key={cx} cx={cx} cy={cy} rx="2.7" ry="2.4" fill="var(--w-acc)" stroke="currentColor" strokeWidth={small ? 1.9 : 1.6} />
      ))}
    </>
  );
}

/** Chỉ dấu hình (chữ w có bạn nhỏ), cho chỗ vuông như avatar, icon. */
export function LogoMark({ size = 32, title }: { size?: number; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} style={{ overflow: "visible" }}>
      <MarkParts small={size <= 32} />
    </svg>
  );
}

/**
 * Logo Winkuri đầy đủ: chữ w vẽ tay có bạn nhỏ ló đầu, nối với "inkuri" chữ Baloo 2 ExtraBold.
 * Chữ w cao bằng x-height của Baloo 2 (0.495em) nên cả cụm đọc liền một chữ. Màu nét theo currentColor.
 */
export function Logo({ height = 30, motion = false, style }: { height?: number; motion?: boolean; style?: React.CSSProperties }) {
  return (
    <svg height={height} width={(height * 248) / 64} viewBox="0 0 248 64" role="img" aria-label="winkuri" style={{ overflow: "visible", flex: "none", ...style }}>
      <MarkParts motion={motion} />
      <text x="58.4" y="59.3" fontSize="70.7" fontWeight="800" letterSpacing="-1.4" fill="currentColor" style={{ fontFamily: "var(--font-display)" }}>
        inkuri
      </text>
    </svg>
  );
}

/** Ngôi sao lấp lánh của nút Premium. */
export function SparkleIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2z" />
      <path fill="currentColor" d="M19 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" />
    </svg>
  );
}
