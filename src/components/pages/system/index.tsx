import { Check, LayoutGrid, Moon, Shuffle, Sun, X } from "lucide-react";
import { makeT, type Lang, type T } from "@/i18n";
import { face } from "@/lib/faces";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/components/site/icons";
import { NpmPill } from "@/components/site/npm-pill";
import { ExpressionSheet, MotionBody, Swatches, Switches, TabsCard, TypeTester, type Swatch } from "./interactive";
import { EXPR } from "./expressions";
import "./styles.css";

// Ảnh dùng trên trang (mã /_blob/ của bản thiết kế).
const F = {
  huHappy: "f0bbdbe62952dee93125bdbf1ec9964b", catBlep: "94846a8a0e8dcbd4a0938b309ac3259d", catLaugh: "4bcb7baa787d76ab5bf902bef8a3f99e",
  huShy: "1f04d670215b5c686cd0c3a281b50ae1", catSleepy: "8c86091831570ad06f57abadf48fbafd", catWink: "fabbeaae601621a4b82edc1fbfa7b11a",
  huCurious: "a49efefb1d8ed4482cec8c7b119b5a39", catLove: "86e3c6a02d41cb76d3308e7e5a3e10ac", huLaugh: "90e14b3cdfc7ad07c99a7bb6d4e8444c",
  catHappy: "fd1cac34685f97004af84cb1b03b10fd", c1: "a05bfe7e66ef2ee2c7aa11314be43cef", catSurprised: "0a7a34148f94634a0f39d280983b0e78",
  c3: "be2c97342f1b9b43f677a383925149f9", c8: "a5281b70d3ac2b5481a162555eb4e5d9", c21: "3cada5fb4a4b2ae1fe2d71d74989fd99",
  c5: "3f2b7d9465d6d7ed615d027abc8911a2", catShy: "7c4008b2f53b05fb385474e45cef02dd", huNeutral: "3a2598aa7c5d85bb77927fad891812c5",
  animeWink: "48dbea6c9a749473d504d17371efe22b", chibiHappy: "dd539583160a8713131028fe19a290f1",
};
const img = (k: keyof typeof F) => face(F[k]);

// Mười một token: khoá, biến CSS, nhãn, công dụng, giá trị sáng / tối, tỉ lệ tương phản sáng / tối.
const TOK: [string, string, string, string, string, string, [string, string]?][] = [
  ["bg", "--w-bg", "Nền trang", "Nền của mọi trang.", "#ffffff", "#131115"],
  ["bg2", "--w-bg2", "Nền vùng", "Dải nền xen kẽ giữa các mục.", "#f8f5f1", "#19161c"],
  ["surf", "--w-surf", "Bề mặt thẻ", "Thẻ, bảng, ô nổi.", "#ffffff", "#1f1b22"],
  ["sunk", "--w-sunk", "Lõm, chip", "Thanh tab, chip chưa chọn.", "#f3efea", "#17141a"],
  ["line", "--w-line", "Đường kẻ", "Viền mảnh, vạch chia.", "#ece6df", "#2d2831"],
  ["ink", "--w-ink", "Chữ chính", "Tiêu đề và thân bài.", "#24201f", "#f6f1ec", ["16.1:1", "16.7:1"]],
  ["ink2", "--w-ink2", "Chữ phụ", "Chú thích, nhãn.", "#655f5b", "#b4acb2", ["6.3:1", "8.5:1"]],
  ["acc", "--w-acc", "Cam Winkuri", "Điểm nhấn, chỉ để trang trí.", "#ff6a3d", "#ff7a4f", ["trang trí", "trang trí"]],
  ["accText", "--w-acc-text", "Cam cho chữ", "Liên kết, nhãn nhỏ màu cam.", "#c2410c", "#ff9470", ["5.2:1", "8.7:1"]],
  ["sun", "--w-sun", "Nắng", "Vùng chọn chữ, ngôi sao.", "#ffc53d", "#ffcf5c"],
  ["btn", "--w-btn", "Nút chính", "Nền nút hành động chính.", "#24201f", "#f6f1ec", ["16.1:1", "16.7:1"]],
];
const NAV: [string, string][] = [["rules", "Nguyên tắc"], ["color", "Màu"], ["type", "Chữ"], ["shape", "Hình khối"], ["comp", "Thành phần"], ["motion", "Chuyển động"], ["face", "Nhân vật"], ["sheet", "Biểu cảm"]];

/* ---------- Khung mục ---------- */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="text-[13px] font-extrabold text-brand-text">{children}</span>;
}

function Head({ id, eb, title, sub }: { id: string; eb: string; title: string; sub: string }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-6">
      <div>
        <Eyebrow>{eb}</Eyebrow>
        <h2 id={`h-${id}`} className="mt-2 mb-0 font-display text-[clamp(32px,4.4vw,44px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-ink">{title}</h2>
      </div>
      <p className="m-0 max-w-[440px] text-[15.5px] leading-[1.6] font-semibold text-ink2">{sub}</p>
    </div>
  );
}

function Sec({ id, band, children }: { id: string; band?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className={cn("scroll-mt-[70px]", band && "border-y border-line bg-bg2")}>
      <div className="mx-auto max-w-[1236px] px-5 py-14 sm:px-7 md:py-[72px]">{children}</div>
    </section>
  );
}

function Card({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-[28px] bg-surf p-[26px] shadow-line", className)}>
      <p className="mt-0 mb-5 text-[15px] font-extrabold text-ink">{title}</p>
      {children}
    </div>
  );
}

function Bubble({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block rounded-[14px] bg-surf px-[11px] py-1.5 text-[13px] leading-[1.2] font-extrabold whitespace-nowrap text-ink shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)]">
      {children}
      <span aria-hidden="true" className="absolute -bottom-[5px] left-3.5 size-2.5 rotate-45 rounded-[0_0_3px_0] bg-surf" />
    </span>
  );
}

const Face = ({ k, px, style, className }: { k: keyof typeof F; px: number; style?: React.CSSProperties; className?: string }) => (
  <img className={cn("ds-face", className)} src={img(k)} alt="" style={{ width: px, height: px, ...style }} />
);

/* ---------- Trang ---------- */
export function SystemPage({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  return (
    <div className="overflow-x-clip">
      <Hero t={t} />
      <Rules t={t} />
      <Colors t={t} />
      <Types t={t} />
      <Shape t={t} />
      <Comps t={t} />
      <MotionSec t={t} />
      <Faces t={t} />
      <Sheet t={t} />
    </div>
  );
}

function Hero({ t }: { t: T }) {
  const stack: [keyof typeof F, number, number, number][] = [["huHappy", 132, -6, 0], ["catBlep", 150, 5, 0.3], ["animeWink", 128, -3, 0.6], ["chibiHappy", 140, 6, 0.9]];
  return (
    // Dải nền vùng kéo ngược lên sau header (header nằm ngoài <main>) như bản thiết kế.
    <section className="relative border-b border-line bg-bg2 before:absolute before:inset-x-0 before:bottom-full before:h-[200px] before:bg-bg2 before:content-['']">
      <div className="grid-cols-1 mx-auto grid max-w-[1236px] items-center gap-10 px-5 pt-11 pb-14 sm:px-7 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <Eyebrow>{t("Hệ thiết kế · v2.4")}</Eyebrow>
          <h1 className="mt-3 mb-0 font-display text-[clamp(40px,6vw,62px)] leading-[1.02] font-extrabold tracking-[-0.04em] text-ink">
            {t("Mềm, tròn, và luôn")}<br />{t("có ai đó nhìn bạn.")}
          </h1>
          <p className="mt-[18px] mb-0 max-w-[560px] text-[clamp(16px,1.4vw,17.5px)] leading-[1.6] font-semibold text-ink2">
            {t("Mọi thứ Winkuri dùng để dựng giao diện: màu, chữ, hình khối, thành phần, chuyển động và cách đặt nhân vật. Trang sáng và trang tối dùng chung tên token, chỉ khác giá trị.")}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["11 token màu", "3 họ chữ", "5 mức bo góc", "6 chuyển động", "26 biểu cảm"].map((s) => (
              <span key={s} className="inline-flex h-[30px] items-center rounded-full bg-surf px-3 text-[12.5px] font-extrabold text-ink shadow-line">{t(s)}</span>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="flex items-end pl-[22px] max-sm:pl-3.5">
          {stack.map(([k, px, r, d]) => (
            <img
              key={k}
              className="ds-face -ml-[22px] size-[var(--s)] max-sm:-ml-3.5 max-sm:size-[calc(var(--s)*.62)]"
              src={img(k)}
              alt=""
              style={{ "--s": `${px}px`, "--r": `${r}deg`, animation: `pk-bob 3s ${d}s ease-in-out infinite` } as React.CSSProperties}
            />
          ))}
        </div>
      </div>
      <nav aria-label={t("Các mục")} className="sy-nav mx-auto flex max-w-[1236px] flex-wrap gap-1 px-5 pb-[22px] sm:px-7">
        {NAV.map(([k, s]) => <a key={k} href={`#${k}`}>{t(s)}</a>)}
      </nav>
    </section>
  );
}

function Rules({ t }: { t: T }) {
  const PR: [keyof typeof F, string, string][] = [
    ["huHappy", "Mặt trước, khung sau", "Nhân vật đứng thẳng trên trang. Không vòng tròn, không ô vuông phía sau."],
    ["catLaugh", "Mỗi mặt một cảm xúc", "Không để mặt trống trơn. Trong đám đông, mỗi mặt mang một nét riêng."],
    ["huShy", "Phẳng và mềm", "Màu phẳng, bóng đổ nhẹ. Không bóng kính, không khối 3D."],
    ["catSleepy", "Nhường người dùng", "Tương phản đạt AA, chuyển động tắt hẳn khi người dùng chọn giảm chuyển động."],
  ];
  return (
    <Sec id="rules">
      <Head id="rules" eb={t("Nguyên tắc")} title={t("Bốn điều không đổi")} sub={t("Khi phân vân giữa hai cách làm, chọn cách giữ đúng bốn điều này.")} />
      <div className="grid-cols-1 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {PR.map(([k, a, b], i) => (
          <div key={k} className="flex flex-col gap-3.5 rounded-[28px] bg-surf p-6 shadow-line">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[13px] font-bold text-brand-text">0{i + 1}</span>
              <Face k={k} px={76} className="pk-lift" />
            </div>
            <h3 className="m-0 font-display text-[22px] leading-[1.15] font-extrabold text-ink">{t(a)}</h3>
            <p className="m-0 text-[14.5px] leading-[1.55] font-semibold text-ink2">{t(b)}</p>
          </div>
        ))}
      </div>
    </Sec>
  );
}

function Colors({ t }: { t: T }) {
  const items: Swatch[] = TOK.map(([k, v, lbl, use, light, dark, ratio]) => ({
    k, v, light, dark, label: t(lbl), use: t(use), aria: t(`Chép mã màu ${lbl}`),
    ratio: ratio && [t(ratio[0]), t(ratio[1])],
  }));
  return (
    <Sec id="color" band>
      <Head id="color" eb={t("Màu")} title={t("Mười một token, hai bộ giá trị")} sub={t("Bấm một ô để chép mã màu. Tỉ lệ tương phản đo trên nền trang, với chữ thường đều trên 4.5:1.")} />
      <Swatches items={items} copied={t("Đã chép")} />
      <div className="mt-[22px] rounded-[28px] bg-surf px-6 py-[22px] shadow-line">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[15px] font-extrabold text-ink">{t("Sáng và tối cạnh nhau")}</span>
          <span className="inline-flex gap-3.5 text-[12.5px] font-bold text-ink2">
            <span className="inline-flex items-center gap-1.5"><Sun className="size-[17px]" strokeWidth={2} aria-hidden="true" />{t("Sáng")}</span>
            <span className="inline-flex items-center gap-1.5"><Moon className="size-[17px]" strokeWidth={2} aria-hidden="true" />{t("Tối")}</span>
          </span>
        </div>
        {/* Hai giá trị cố định đặt cạnh nhau, không đổi theo giao diện đang xem. */}
        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6 lg:grid-cols-11">
          {TOK.map(([k, , , , light, dark]) => (
            <div key={k} className="flex min-w-0 flex-col items-center gap-1.5">
              <span className="flex h-[58px] w-full overflow-hidden rounded-[14px] shadow-line">
                <span className="flex-1" style={{ background: light }} />
                <span className="flex-1" style={{ background: dark }} />
              </span>
              <code className="font-mono text-[11px] font-medium text-ink2">{k}</code>
            </div>
          ))}
        </div>
      </div>
    </Sec>
  );
}

function Types({ t }: { t: T }) {
  const rows = [
    { name: t("Hiển thị"), spec: "Baloo 2 · 72 / 800", cls: "font-display text-[clamp(40px,5vw,72px)] leading-none font-extrabold tracking-[-0.04em]" },
    { name: t("Tiêu đề mục"), spec: "Baloo 2 · 44 / 800", cls: "font-display text-[clamp(30px,3.1vw,44px)] leading-[1.05] font-extrabold tracking-[-0.03em]" },
    { name: t("Tên nhân vật"), spec: "Baloo 2 · 26 / 800", cls: "font-display text-[26px] leading-[1.1] font-extrabold tracking-[-0.02em]" },
    { name: t("Thân bài"), spec: "Nunito · 17 / 600", cls: "font-sans text-[17px] leading-[1.6] font-semibold" },
    { name: t("Nhãn"), spec: "Nunito · 13 / 800", cls: "font-sans text-[13px] leading-[1.3] font-extrabold" },
    { name: t("Mã"), spec: "JetBrains Mono · 14 / 500", cls: "font-mono text-sm leading-[1.6] font-medium" },
  ];
  return (
    <Sec id="type">
      <Head id="type" eb={t("Chữ")} title={t("Gõ thử một câu")} sub={t("Baloo 2 cho tiêu đề, Nunito cho thân bài, JetBrains Mono cho mã. Cả ba đều có đủ dấu tiếng Việt.")} />
      <TypeTester rows={rows} fallback={t("Mỗi tên một gương mặt")} label={t("Câu để xem thử")} placeholder={t("Gõ gì đó, ví dụ tên bạn")} />
    </Sec>
  );
}

function Shape({ t }: { t: T }) {
  const RAD: [number, string, keyof typeof F][] = [[12, "Nút nhỏ, mã", "catWink"], [16, "Ô nhập, ô ảnh", "huCurious"], [22, "Thẻ nhỏ", "catLove"], [28, "Thẻ lớn, khung", "huLaugh"], [999, "Viên thuốc", "catHappy"]];
  const SP = [4, 8, 12, 16, 24, 32, 48, 64];
  const EL: [string, string, string][] = [["ring", "Viền", "shadow-line"], ["shadow", "Nổi", "shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)]"], ["drop", "Bóng mặt", ""]];
  return (
    <Sec id="shape" band>
      <Head id="shape" eb={t("Hình khối")} title={t("Bo tròn, khoảng cách, độ nổi")} sub={t("Bo góc lớn dần theo kích thước. Khoảng cách theo bậc 4. Chỉ có hai mức nổi, cộng bóng riêng cho nhân vật.")} />
      <Card title={t("Bo góc")}>
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-6 sm:justify-between">
          {RAD.map(([r, u, k]) => (
            <div key={r} className="flex flex-col items-center gap-2.5">
              <span className="grid size-[112px] place-items-center bg-surf shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)]" style={{ borderRadius: r }}>
                <img loading="lazy" decoding="async" src={img(k)} alt="" className="size-16" />
              </span>
              <code className="font-mono text-[12.5px] font-medium text-ink">{r}</code>
              <span className="text-[12.5px] font-semibold text-ink2">{t(u)}</span>
            </div>
          ))}
        </div>
      </Card>
      <div className="grid-cols-1 mt-3.5 grid gap-3.5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Card title={t("Khoảng cách")}>
          <div className="flex flex-col gap-2.5">
            {SP.map((s, i) => (
              <div key={s} className="grid grid-cols-[34px_1fr] items-center gap-3">
                <code className="font-mono text-xs font-medium text-ink2">{s}</code>
                <span className="h-3.5 max-w-full rounded-md bg-brand" style={{ width: s * 4, opacity: +(0.35 + i * 0.09).toFixed(2) }} />
              </div>
            ))}
          </div>
        </Card>
        <Card title={t("Độ nổi")}>
          <div className="flex flex-wrap justify-around gap-3 pt-2.5">
            {EL.map(([k, n, sh]) => (
              <div key={k} className="flex flex-col items-center gap-2.5">
                <span className={cn("grid h-20 w-[104px] place-items-center rounded-[22px] bg-surf", sh)}>{k === "drop" && <Face k="c1" px={58} />}</span>
                <code className="font-mono text-xs font-medium text-ink">{k}</code>
                <span className="text-[12.5px] font-semibold text-ink2">{t(n)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Sec>
  );
}

function Comps({ t }: { t: T }) {
  const Lab = ({ children }: { children: string }) => <p className="mt-0 mb-3 text-[12.5px] font-extrabold text-ink2">{children}</p>;
  const Box = ({ children }: { children: React.ReactNode }) => <div className="min-w-0 rounded-[28px] bg-surf p-6 shadow-line">{children}</div>;
  const tabs = [
    { tab: t("Người"), img: img("huHappy"), alt: t("Thảo Vy, vui", "Thảo Vy, happy"), name: "Thảo Vy", sub: t("Winkuri · người"), tag: t("tính tò mò") },
    { tab: t("Mèo"), img: img("catBlep"), alt: t("Mochi, lè lưỡi", "Mochi, blep"), name: "Mochi", sub: t("Winkuri · mèo"), tag: t("tính tinh nghịch") },
    { tab: "Anime", img: img("animeWink"), alt: t("Hikari, nháy mắt", "Hikari, winking"), name: "Hikari", sub: t("Nét anime"), tag: t("tính sôi nổi") },
    { tab: "Chibi", img: img("chibiHappy"), alt: t("Mochi, vui", "Mochi, happy"), name: "Mochi", sub: t("Nét chibi"), tag: t("tính hiền lành") },
  ];
  const chips: [string, boolean][] = [["Cười lớn", true], ["10 loài", false], ["MIT", false], ["Mới", false]];
  return (
    <Sec id="comp">
      <Head id="comp" eb={t("Thành phần")} title={t("Những mảnh ghép bấm được")} sub={t("Nút viên thuốc cho hành động chính, công tắc có lò xo nhẹ, tab nằm trong rãnh lõm. Bấm thử ngay ở đây.")} />
      <div className="grid-cols-1 grid gap-3.5 lg:grid-cols-2">
        <Box>
          <Lab>{t("Nút")}</Lab>
          <div className="flex flex-wrap gap-2.5">
            <button type="button" className="ds-b bg-btn text-btn-ink"><LayoutGrid className="size-[15px]" strokeWidth={2.4} aria-hidden="true" />{t("Bắt đầu")}</button>
            <button type="button" className="ds-b bg-surf text-ink shadow-line"><GithubIcon />GitHub</button>
            <button type="button" className="ds-b bg-brand text-brand-ink"><Shuffle className="size-[15px]" strokeWidth={2} aria-hidden="true" />{t("Xáo mặt")}</button>
            <button type="button" className="ds-b bg-sunk text-ink2" disabled>{t("Đang tải")}</button>
          </div>
          <div className="mt-4"><NpmPill label={t("Sao chép lệnh cài đặt")} /></div>
        </Box>
        <Box>
          <Lab>{t("Công tắc")}</Lab>
          <Switches labels={[t("Mắt nhìn theo con trỏ"), t("Lây cảm xúc trong đám đông"), t("Ngủ gật khi vắng người")]} />
        </Box>
        <Box>
          <Lab>{t("Tab và thẻ nhân vật")}</Lab>
          <TabsCard tabs={tabs} />
        </Box>
        <Box>
          <Lab>{t("Chip và bong bóng thoại")}</Lab>
          <div className="flex flex-wrap gap-2">
            {chips.map(([s, on]) => (
              <span key={s} className={cn("inline-flex h-8 items-center gap-1.5 rounded-full px-[13px] text-[12.5px] font-extrabold", on ? "bg-surf text-ink shadow-line" : "bg-sunk text-ink2")}>
                {on && <span className="size-[7px] rounded-full bg-brand" />}
                {t(s)}
              </span>
            ))}
          </div>
          <div className="mt-[22px] flex items-end gap-[18px]">
            <Face k="catSurprised" px={84} />
            <div className="flex flex-col items-start gap-2.5 pb-4">
              <Bubble>{t("Ơ, ai chọc tớ đấy?")}</Bubble>
              <Bubble>Zzz…</Bubble>
            </div>
          </div>
        </Box>
      </div>
    </Sec>
  );
}

function MotionSec({ t }: { t: T }) {
  const items = [
    { an: "pk-float", name: t("Lơ lửng"), spec: t("6 s · ease-in-out"), use: t("Mặt bay nhẹ ở trang chủ"), img: img("c3"), dur: "6s" },
    { an: "pk-bob", name: t("Nảy"), spec: t("2.4 s · nén khi chạm đất", "2.4 s · squash on landing"), use: t("Đang vui, đang phấn khích"), img: img("c8"), dur: "2.4s" },
    { an: "pk-wiggle", name: t("Lắc"), spec: "1.4 s · ±7°", use: t("Bị chọc, đang dỗi"), img: img("c21"), dur: "1.4s" },
    { an: "pk-breathe", name: t("Thở"), spec: t("3.6 s · co giãn 3%", "3.6 s · 3% stretch"), use: t("Đang ngủ trong đống mặt"), img: img("c5"), dur: "3.6s" },
  ];
  const EASE: [string, string, string][] = [["Lò xo", "cubic-bezier(.3,1.6,.5,1)", "M0 80 C 18 -40, 30 4, 100 0"], ["Êm", "ease-in-out", "M0 80 C 42 80, 58 0, 100 0"], ["Đều", "linear", "M0 80 L 100 0"]];
  const curves = (
    <div className="rounded-[28px] bg-surf px-[26px] py-[22px] shadow-line">
      <p className="mt-0 mb-1 text-[15px] font-extrabold text-ink">{t("Đường cong")}</p>
      {EASE.map(([n, c, p]) => (
        <div key={c} className="grid grid-cols-[100px_1fr] items-center gap-4 border-b border-line py-3">
          <svg viewBox="-6 -46 112 132" width="100" height="72" aria-hidden="true">
            <path d="M0 80 H100 M0 0 H100" stroke="var(--w-line)" strokeWidth="2" fill="none" />
            <path d={p} stroke="var(--w-acc)" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
          <div className="min-w-0">
            <span className="block text-sm font-extrabold text-ink">{t(n)}</span>
            <code className="font-mono text-[11.5px] font-medium text-ink2">{c}</code>
            <div className="ds-track relative mt-2 h-[30px] rounded-full bg-sunk">
              <img loading="lazy" decoding="async" src={img("catHappy")} alt="" className="absolute top-0.5 left-[3px] size-[26px]" style={{ animation: `ds-ease 2.2s ${c} infinite alternate` }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
  return (
    <Sec id="motion" band>
      <Head id="motion" eb={t("Chuyển động")} title={t("Nảy một chút, rồi thôi")} sub={t("Chuyển động nói lên cảm xúc chứ không để khoe. Tất cả tắt hẳn khi người dùng chọn giảm chuyển động.")} />
      <MotionBody
        items={items}
        curves={curves}
        title={t("Giảm chuyển động")}
        body={t("Mắt vẫn đổi hướng để mặt còn sống, nhưng không chớp, không nảy, không lây cảm xúc.")}
        toggle={t("Xem thử khi tắt chuyển động")}
      />
    </Sec>
  );
}

function Faces({ t }: { t: T }) {
  const Pair = ({ good, bad, a, b }: { good: React.ReactNode; bad: React.ReactNode; a: string; b: string }) => {
    const box = (badge: React.ReactNode, el: React.ReactNode, txt: string, no: boolean) => (
      <div className="flex min-w-0 flex-1 basis-0 flex-col gap-2.5">
        <div className={cn("grid h-[150px] place-items-center overflow-hidden rounded-[20px] bg-bg2", no ? "shadow-[inset_0_0_0_2px_#e5484d33]" : "shadow-[inset_0_0_0_2px_#1f9d6a33]")}>{el}</div>
        {badge}
        <span className="text-[13px] leading-[1.45] font-semibold text-ink2">{txt}</span>
      </div>
    );
    const ok = <span className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#14805a] dark:text-[#4fd39b]"><Check className="size-[15px]" strokeWidth={3} aria-hidden="true" />{t("Nên")}</span>;
    const no = <span className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#c9303a] dark:text-[#ff7a7f]"><X className="size-[15px]" strokeWidth={3} aria-hidden="true" />{t("Không nên")}</span>;
    return <div className="flex flex-col gap-3 rounded-[28px] bg-surf p-[18px] shadow-line sm:flex-row">{box(ok, good, a, false)}{box(no, bad, b, true)}</div>;
  };
  // Ví dụ "không nên": mặt nhốt trong vòng tròn, và mặt bị nghiêng 3D, bóng kính.
  const framed = <span className="grid size-[116px] place-items-center rounded-full bg-brand"><img loading="lazy" decoding="async" src={img("huHappy")} alt="" className="size-[84px]" /></span>;
  const glossy = (
    <span className="relative inline-block size-[100px] [transform:perspective(300px)_rotateY(24deg)_rotateX(8deg)]">
      <img loading="lazy" decoding="async" src={img("catHappy")} alt="" className="size-[100px] [filter:saturate(1.4)_contrast(1.15)]" />
      <span className="absolute inset-[8px_22px_46px_14px] rounded-full bg-[radial-gradient(circle_at_40%_30%,rgba(255,255,255,.85),rgba(255,255,255,0)_70%)]" />
    </span>
  );
  const crowdOk = ([["huLaugh", -8], ["catShy", 6], ["huCurious", -3], ["catSleepy", 9]] as [keyof typeof F, number][]).map(([k, r]) => (
    <Face key={k} k={k} px={58} style={{ margin: "0 -6px", transform: `rotate(${r}deg)` }} />
  ));
  const crowdNo = [0, 1, 2, 3].map((i) => <Face key={i} k="huNeutral" px={58} style={{ margin: "0 -6px" }} />);
  return (
    <Sec id="face">
      <Head id="face" eb={t("Nhân vật")} title={t("Đặt mặt sao cho đúng")} sub={t("Bốn cặp nên và không nên. Nhân vật là linh hồn của trang, đừng để chúng bị nhốt, bị bóng loáng hay bị nhân bản.")} />
      <div className="grid-cols-1 grid gap-3.5 lg:grid-cols-2">
        <Pair good={<Face k="huHappy" px={110} />} bad={framed} a={t("Để mặt đứng thẳng trên nền trang.")} b={t("Đặt mặt vào vòng tròn màu hay ô vuông.")} />
        <Pair good={<Face k="catHappy" px={100} />} bad={glossy} a={t("Màu phẳng, bóng đổ mềm dưới chân.")} b={t("Thêm bóng kính, nghiêng 3D, tăng độ gắt.")} />
        <Pair good={<span className="flex">{crowdOk}</span>} bad={<span className="flex">{crowdNo}</span>} a={t("Đám đông nhiều cảm xúc, mỗi mặt nghiêng một chút.")} b={t("Mọi mặt cùng một nét, xếp thẳng hàng.")} />
        <Pair
          good={<span className="flex items-end gap-2.5"><Face k="catLove" px={44} /><Face k="catLove" px={72} /><Face k="catLove" px={100} /></span>}
          bad={<span className="flex items-center gap-2.5"><Face k="catLove" px={18} /><span className="text-xs font-semibold text-ink2">{t("Mặt 18px")}</span></span>}
          a={t("Dùng từ 32px trở lên để còn thấy mắt.")}
          b={t("Thu nhỏ quá mức, mặt thành một chấm màu.")}
        />
      </div>
    </Sec>
  );
}

function Sheet({ t }: { t: T }) {
  const list = EXPR.map((e) => ({ id: e.id, label: t(e.label), hu: face(e.hu), cat: face(e.cat) }));
  return (
    <Sec id="sheet" band>
      <Head id="sheet" eb={t("Biểu cảm")} title={t("26 nét mặt, bấm để xem")} sub={t("Mỗi tên biểu cảm là một giá trị của expression. Chọn loài, rồi bấm một mặt để xem lớn và lấy mã.")} />
      <ExpressionSheet list={list} species={[t("Người"), t("Mèo")]} names={["Thảo Vy", "Mochi"]} />
    </Sec>
  );
}
