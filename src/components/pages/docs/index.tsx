import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { href, makeT, type Lang, type T } from "@/i18n";
import { GithubIcon } from "@/components/site/icons";
import { GITHUB_CHANGELOG, GITHUB_ISSUES, githubSource } from "@/lib/links";
import { cn } from "@/lib/utils";
import { CodeBlock, type Tok } from "./code";
import { Playground } from "./playground";
import { DocNav, Faq, Feedback } from "./widgets";
import { HU, IMG, NAV, ORDER, PG_ART, PG_EX, SPECIES } from "./data";
import "./styles.css";

const P = "mt-0 mb-4 text-base leading-[1.7] font-semibold text-ink2";
const LABEL = "mt-[22px] mb-1.5 ml-3 text-xs font-extrabold tracking-[.06em] text-ink2 uppercase";

/** Mã nội dòng trong đoạn văn. */
function Ic({ children }: { children: React.ReactNode }) {
  return <code className="rounded-[7px] bg-sunk px-[7px] py-0.5 font-mono text-[0.88em] font-medium text-ink">{children}</code>;
}

function Sec({ id, title, eyebrow, children }: { id: string; title: string; eyebrow?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-5 pt-[72px]">
      {eyebrow && <p className="mt-0 mb-2 text-[12.5px] font-extrabold tracking-[.06em] text-brand-text uppercase">{eyebrow}</p>}
      <h2 id={`${id}-h`} className="mt-0 mb-4 font-display text-[clamp(26px,4vw,34px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-ink">{title}</h2>
      {children}
    </section>
  );
}

function Callout({ kind, title, text, t }: { kind: "tip" | "note"; title: string; text: string; t: T }) {
  const tip = kind === "tip";
  return (
    <div className={cn("my-5 flex gap-3.5 rounded-[18px] px-[18px] py-4", tip ? "bg-[color-mix(in_oklab,var(--w-acc)_11%,var(--w-bg2))]" : "bg-[color-mix(in_oklab,#4aa8ff_12%,var(--w-bg2))]")}>
      <img loading="lazy" decoding="async" src={tip ? HU.wink : HU.thinking} alt="" width={46} height={46} className="size-[46px] flex-none" />
      <div>
        <p className="m-0 text-sm font-extrabold text-ink">{t(`${tip ? "Mẹo" : "Lưu ý"} · ${title}`)}</p>
        <p className="mt-1 mb-0 text-[14.5px] leading-[1.6] font-semibold text-ink2">{t(text)}</p>
      </div>
    </div>
  );
}

/** Bảng tham chiếu: cột đầu là tên (th scope=row); `codeCols` là các cột in kiểu mã. */
function RefTable({ head, widths, rows, codeCols }: { head: string[]; widths: number[]; rows: React.ReactNode[][]; codeCols: number[] }) {
  const cell = "border-b border-line px-3.5 py-[13px] align-top";
  return (
    <div className="overflow-x-auto rounded-[18px] bg-surf shadow-line">
      <table className="t w-full min-w-[600px]">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" style={{ width: `${widths[i]}%` }} className="border-b border-line bg-bg2 px-3.5 py-3 text-left text-[12.5px] font-extrabold text-ink2">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j}>
              <th scope="row" className={cn(cell, "text-left")}><code className="font-mono text-[13px] font-medium text-ink">{r[0]}</code></th>
              {r.slice(1).map((x, i) =>
                codeCols.includes(i + 1) ? (
                  <td key={i} className={cell}><code className="font-mono text-[12.5px] font-medium text-brand-text">{x}</code></td>
                ) : (
                  <td key={i} className={cn(cell, "text-sm leading-[1.55] font-semibold text-ink2")}>{x}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DocsPage({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const copy = t("Sao chép");
  const ids = NAV.flatMap(([, items]) => items.map(([id]) => id));

  // ---- mẫu mã (giữ màu cú pháp như bảng)
  const PM: [string, Tok[]][] = [
    ["npm", [["k", "npm"], " install winkuri"]],
    ["pnpm", [["k", "pnpm"], " add winkuri"]],
    ["yarn", [["k", "yarn"], " add winkuri"]],
    ["CDN", [["c", t("<!-- không cần bước build -->", "<!-- no build step needed -->")], "\n", ["a", "<script"], " type=", ["s", '"module"'], " src=", ["s", '"https://unpkg.com/winkuri"'], ["a", "></script>"]]],
  ];
  const FW: [string, string, Tok[]][] = [
    ["JavaScript", "main.ts", [["k", "import"], " { Face } ", ["k", "from"], " ", ["s", '"winkuri"'], ";\n\n", ["k", "new"], " Face(document.querySelector(", ["s", '"#me"'], "), {\n  name: ", ["s", '"Mochi"'], ",\n  art: ", ["s", '"chibi"'], ",\n});"]],
    ["React", "Avatar.tsx", [["k", "import"], " { Face } ", ["k", "from"], " ", ["s", '"winkuri/react"'], ";\n\n", ["k", "export function"], " Avatar() {\n  ", ["k", "return"], " ", ["a", "<Face"], " name=", ["s", '"Mochi"'], " art=", ["s", '"chibi"'], " ", ["a", "/>"], ";\n}"]],
    ["Vue", "Avatar.vue", [["a", "<script"], " setup", ["a", ">"], "\n", ["k", "import"], " { Face } ", ["k", "from"], " ", ["s", '"winkuri/vue"'], ";\n", ["a", "</script>"], "\n\n", ["a", "<template>"], "\n  ", ["a", "<Face"], " name=", ["s", '"Mochi"'], " art=", ["s", '"chibi"'], " ", ["a", "/>"], "\n", ["a", "</template>"]]],
    ["HTML", "index.html", [["a", "<winkuri-face"], " name=", ["s", '"Mochi"'], " art=", ["s", '"chibi"'], ["a", "></winkuri-face>"], "\n\n", ["c", t("<!-- thẻ tự định nghĩa, có sẵn khi tải từ CDN -->", "<!-- custom element, ready when loaded from the CDN -->")]]],
  ];
  const MIX: Tok[] = ["face.setExpression({ happy: ", ["a", "0.6"], ", shy: ", ["a", "0.45"], " });  ", ["c", t("// vui mà ngại")]];
  const SERVER: Tok[] = [["k", "import"], " { avatar } ", ["k", "from"], " ", ["s", '"winkuri"'], ";\n\n", ["k", "const"], " svg = avatar(", ["s", '"Bơ"'], ", {\n  species: ", ["s", '"dog"'], ",\n  expression: ", ["s", '"blep"'], ",\n});"];

  // ---- dữ liệu chữ
  const cards: [string, string, string, string][] = [
    ["install", "Cài trong 30 giây", "Một lệnh npm, không phụ thuộc gì thêm.", HU.happy],
    ["play", "Đổi nét vẽ", "Winkuri, anime, chibi: chỉ đổi một prop.", IMG.chibiStar],
    ["static", "Xuất SVG tĩnh", "Cho email, ảnh chia sẻ, render ở server.", IMG.animeWink],
  ];
  const arts: [string, string, string][] = [
    [HU.happy, 'art="winkuri"', "Mặc định. Tròn, mềm, má hồng."],
    [IMG.animeHappy, 'art="anime"', "Mắt to có tròng, tóc tách lọn."],
    [IMG.chibiHappy, 'art="chibi"', "Đầu tròn như mochi, thân tí hon."],
  ];
  const props: React.ReactNode[][] = [
    ["name", "string", '"Winkuri"', t("Tên sinh ra khuôn mặt. Cùng tên luôn ra cùng mặt và cùng tính nết.")],
    ["art", "winkuri | anime | chibi", "winkuri", t("Nét vẽ. Chỉ áp dụng cho người.")],
    ["species", "auto | human | cat …", "auto", <>{t("Một trong 10 loài.")} <code className="font-mono">auto</code> {t("để tên tự chọn.")}</>],
    ["pack", "shapes | doodles | pixels …", "", t("Dùng một trong 9 bộ phong cách thay cho mặt Winkuri.")],
    ["expression", "ExpressionName", "neutral", t("Giữ một biểu cảm. Bỏ trống để mặt tự cảm xúc.")],
    ["intensity", "number", "1", t("Cường độ biểu cảm, từ 0 đến 1,2.")],
    ["track", "boolean", "true", t("Mắt và đầu nhìn theo con trỏ.")],
    ["social", "boolean", "true", t("Cười, ngáp, giật mình lây sang khuôn mặt gần đó.")],
    ["size", "number", "160", t("Cạnh của khuôn mặt, tính bằng px.")],
  ];
  const methods: React.ReactNode[][] = [
    ["setExpression(name, n)", <>{t("Giữ một biểu cảm, hoặc một hỗn hợp như")} <code className="font-mono">{"{ happy: .6, shy: .45 }"}</code>.</>],
    ["setParams(p)", t("Chỉnh trực tiếp từng tham số: mí mắt, khoé miệng, tai…")],
    ["setAuto()", t("Trả lại cho khuôn mặt tự cảm xúc.")],
    ["drive(input)", t("Điều khiển từ bên ngoài, ví dụ từ camera.")],
    ["toSVG()", t("Chuỗi SVG tĩnh đúng như khuôn mặt đang thể hiện.")],
    ["destroy()", t("Gỡ khuôn mặt khỏi trang.")],
  ];
  const events: React.ReactNode[][] = [
    ["onMood", "(mood) => void", t("Cảm xúc nổi bật thay đổi, ví dụ từ vui sang ngại.")],
    ["onPoke", "(count) => void", t("Người dùng chọc vào mặt. Chọc nhiều quá thì mặt dỗi.")],
    ["onSleep", "() => void", t("Mặt ngủ gật vì người dùng bỏ đi lâu.")],
    ["onWake", "() => void", t("Mặt tỉnh dậy khi con trỏ quay lại.")],
  ];
  const faq: [string, string][] = [
    ["Có cần React không?", "Không. Winkuri là JavaScript thuần và gắn được vào bất kỳ phần tử nào. Gói winkuri/react và winkuri/vue chỉ là lớp vỏ mỏng bên ngoài."],
    ["Hiệu năng ra sao?", "Mọi khuôn mặt dùng chung một vòng lặp, chỉ cập nhật thuộc tính thay đổi, và dừng hẳn khi khuôn mặt ra khỏi màn hình. 75 khuôn mặt tốn khoảng 1 ms mỗi khung hình."],
    ["Cùng một tên có luôn ra cùng một mặt không?", "Có. Tên được băm thành hạt giống, nên “Lan” hôm nay và năm sau vẫn là một Lan. Muốn mặt khác cho cùng tên thì thêm seed."],
    ["Chế độ gương có gửi hình đi đâu không?", "Không. Nhận diện chạy ngay trong trình duyệt. Mô hình chỉ tải về khi người dùng bấm bật camera."],
    ["Người dùng tắt chuyển động thì sao?", "Winkuri tôn trọng prefers-reduced-motion: mắt vẫn đổi hướng nhưng không chớp, không nảy, không lây cảm xúc."],
  ];
  const onPage: [string, string][] = [["install", "Cài đặt"], ["usage", "Dùng nhanh"], ["play", "Sân thử"], ["props", "Tuỳ chọn"], ["faq", "Hỏi đáp"]];

  return (
    <div className="border-t border-line">
      <div className="grid-cols-1 mx-auto grid max-w-[1376px] gap-x-12 gap-y-6 px-5 pt-6 pb-10 sm:px-7 lg:grid-cols-[220px_minmax(0,1fr)] lg:pt-9 xl:grid-cols-[220px_minmax(0,1fr)_196px]">
        {/* ---- mục lục trái */}
        <DocNav
          label={t("Mục lục tài liệu")}
          navLabel={t("Các mục")}
          ids={ids}
          groups={NAV.map(([g, items]) => ({ title: t(g), items: items.map(([id, x]) => [id, t(x)] as [string, string]) }))}
          footer={
            <>
              <p className={LABEL}>{t("Liên kết")}</p>
              <Link className="dc-nav" href={href(lang, "library")}>{t("Thư viện")}</Link>
              <Link className="dc-nav" href={href(lang, "styles")}>{t("Phong cách")}</Link>
              <a className="dc-nav" href={GITHUB_CHANGELOG}>{t("Nhật ký thay đổi")}</a>
              <div className="mt-[22px] flex items-center gap-2 rounded-xl px-3 py-2.5 text-[12.5px] font-semibold text-ink2 shadow-line">
                <span className="size-2 rounded-full bg-[#3fbf6f]" />
                {t("Phiên bản")} <code className="font-mono text-xs font-medium text-ink">2.4.0</code>
              </div>
            </>
          }
          search={{ label: t("Tìm trong tài liệu", "Search the docs"), empty: t("Không có mục nào khớp “{q}”.", "No section matches “{q}”.") }}
        />

        {/* ---- nội dung */}
        <div className="min-w-0">
          <section id="intro" aria-labelledby="intro-h" className="scroll-mt-5">
            <p className="m-0 flex items-center gap-1.5 text-[13px] font-bold text-ink2">
              {t("Tài liệu")} <span aria-hidden="true">/</span> <span className="text-ink">{t("Bắt đầu")}</span>
            </p>
            <h1 id="intro-h" className="mt-3.5 mb-0 font-display text-[clamp(38px,6vw,58px)] leading-[1.02] font-extrabold tracking-[-0.035em] text-ink">{t("Bắt đầu với Winkuri")}</h1>
            <p className={cn(P, "mt-4 max-w-[640px] text-[17px] sm:text-lg")}>{t("Khuôn mặt SVG sống, sinh ra từ một cái tên. Chúng có tính nết, nhìn theo con trỏ và phản ứng khi người dùng chạm vào. Cài từ npm, hoặc chỉ lấy chuỗi SVG tĩnh.")}</p>
            <p className="m-0 flex flex-wrap gap-2">
              {["0 phụ thuộc", "8,6 kB gzip", "MIT", "chạy được ở server", "TypeScript"].map((b) => (
                <span key={b} className="inline-flex h-7 items-center rounded-full bg-surf px-[11px] text-[12.5px] font-extrabold text-ink2 shadow-line">{t(b)}</span>
              ))}
            </p>
            <div className="grid-cols-1 mt-[30px] grid gap-3.5 sm:grid-cols-3">
              {cards.map(([id, title, d, img]) => (
                <a key={id} href={`#${id}`} className="flex items-center gap-3.5 rounded-[22px] bg-surf p-4 text-ink no-underline shadow-[var(--w-shadow),0_0_0_1px_var(--w-line)]">
                  <img className="pk-lift size-[62px] flex-none" src={img} alt="" width={62} height={62} />
                  <span className="flex flex-col gap-[3px]">
                    <span className="font-display text-base font-extrabold">{t(title)}</span>
                    <span className="text-[13px] leading-[1.45] font-semibold text-ink2">{t(d)}</span>
                  </span>
                </a>
              ))}
            </div>
          </section>

          <Sec id="install" title={t("Cài đặt")} eyebrow={t("Bắt đầu")}>
            <p className={P}>{t("Winkuri có sẵn trên npm. Chọn trình quản lý gói bạn đang dùng.")}</p>
            <CodeBlock label={t("Terminal")} copyLabel={copy} tabs={PM.map(([name, toks]) => ({ name, toks }))} />
          </Sec>

          <Sec id="usage" title={t("Dùng nhanh")}>
            <p className={P}>{t("Gắn khuôn mặt vào một phần tử bất kỳ. Nó tự chớp mắt, nhìn theo con trỏ và đổi cảm xúc theo cách bạn tương tác. Chọn framework của bạn:")}</p>
            <div className="grid grid-cols-1 items-stretch gap-3.5 md:grid-cols-[minmax(0,1fr)_220px]">
              <CodeBlock copyLabel={copy} tabs={FW.map(([name, label, toks]) => ({ name, label, toks }))} />
              <div className="flex flex-col items-center justify-center gap-2 rounded-[20px] bg-bg2 p-[18px] shadow-line">
                <span className="self-start text-[12.5px] font-extrabold text-ink2">{t("Kết quả")}</span>
                <img loading="lazy" decoding="async" src={IMG.chibiHappy} alt={t("Mochi nét chibi, đang vui")} width={150} height={150} className="size-[150px] animate-[pk-float_5s_ease-in-out_infinite]" />
                <span className="font-display text-[15px] font-extrabold text-ink">Mochi · chibi</span>
              </div>
            </div>
            <Callout t={t} kind="tip" title="dùng id làm tên" text="Cùng một tên luôn ra cùng một mặt, nên bạn có thể dùng mã người dùng làm tên: mỗi người một gương mặt riêng, không cần lưu ảnh." />
          </Sec>

          <Sec id="play" title={t("Sân thử")} eyebrow={t("Hướng dẫn")}>
            <p className={P}>{t("Đổi nét vẽ và biểu cảm, đoạn mã bên dưới đổi theo. Đây đúng là những gì bạn sẽ dán vào trang.")}</p>
            <Playground
              arts={PG_ART.map((a) => ({
                label: t(a.label), prop: a.prop, name: a.name,
                imgs: PG_EX.map(([e, l]) => ({ src: a.set[e], alt: t(`${a.name}, ${l.toLowerCase()}`) })),
              }))}
              exIds={PG_EX.map(([e]) => e)}
              exLabels={PG_EX.map(([, l]) => t(l))}
              L={{ art: t("Nét vẽ"), expr: t("Biểu cảm"), track: t("Mắt nhìn theo con trỏ"), on: t("Đang nhìn theo con trỏ"), off: t("Mắt đứng yên"), copy: t("Sao chép đoạn mã") }}
            />
          </Sec>

          <Sec id="art" title={t("Nét vẽ và loài")}>
            <p className={P}>
              {t("Hai prop quyết định dáng vẻ.")} <Ic>art</Ic> {t("đổi nét vẽ cho người,")} <Ic>species</Ic> {t("đổi loài. Tên vẫn giữ nguyên, nên mặt vẫn nhận ra là cùng một người.")}
            </p>
            <div className="grid-cols-1 grid gap-3 sm:grid-cols-3">
              {arts.map(([img, c, d]) => (
                <div key={c} className="flex items-center gap-3 rounded-[18px] bg-surf p-3.5 shadow-line">
                  <img loading="lazy" decoding="async" src={img} alt="" width={58} height={58} className="size-[58px] flex-none" />
                  <span className="flex flex-col gap-[3px]">
                    <code className="font-mono text-[13px] font-medium text-brand-text">{c}</code>
                    <span className="text-[13px] leading-[1.4] font-semibold text-ink2">{t(d)}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3.5 rounded-[22px] bg-bg2 p-[18px]">
              <p className="mt-0 mb-3 text-[13px] font-extrabold text-ink">{t("10 giá trị của")} <Ic>species</Ic></p>
              <div className="grid grid-cols-5 gap-x-1 gap-y-3 sm:grid-cols-10 sm:gap-y-1">
                {SPECIES.map(([k, img]) => (
                  <figure key={k} className="m-0 flex flex-col items-center gap-1">
                    <img loading="lazy" decoding="async" className="pk-lift size-[52px] sm:size-16" src={img} alt="" width={64} height={64} />
                    <figcaption className="font-mono text-xs font-medium text-ink2">{k}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </Sec>

          <Sec id="expr" title={t("Biểu cảm")}>
            <p className={P}>
              {t("Có 26 biểu cảm có tên. Truyền một tên vào")} <Ic>expression</Ic>{t(", hoặc trộn nhiều cái theo tỉ lệ bằng")} <Ic>setExpression()</Ic>.
            </p>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-2">
              {ORDER.map((e) => (
                <div key={e} className="flex items-center gap-2 rounded-[14px] bg-surf py-1.5 pr-2.5 pl-1.5 shadow-line">
                  <img loading="lazy" decoding="async" src={HU[e]} alt="" width={34} height={34} className="size-[34px] flex-none" />
                  <code className="font-mono text-[12.5px] font-medium text-ink">{e}</code>
                </div>
              ))}
            </div>
            <div className="mt-4"><CodeBlock label="mix.ts" copyLabel={copy} tabs={[{ toks: MIX }]} /></div>
          </Sec>

          <Sec id="static" title={t("SVG tĩnh")}>
            <p className={P}>
              {t("Cần ảnh cho email, ảnh chia sẻ hay render ở server thì dùng")} <Ic>avatar()</Ic>{t(". Hàm trả về một chuỗi SVG và không cần DOM.")}
            </p>
            <div className="grid-cols-1 grid items-stretch gap-3.5 sm:grid-cols-[minmax(0,1fr)_200px]">
              <CodeBlock label="server.ts" copyLabel={copy} tabs={[{ toks: SERVER }]} />
              <div className="grid place-items-center rounded-[20px] bg-bg2 py-4 shadow-line sm:py-0">
                <img loading="lazy" decoding="async" src={IMG.dogBlep} alt={t("Ảnh SVG tĩnh của chú chó Bơ đang lè lưỡi")} width={140} height={140} className="size-[140px]" />
              </div>
            </div>
            <Callout t={t} kind="note" title="chuyển động" text="Ảnh tĩnh không chớp mắt hay nhìn theo con trỏ. Dùng nó ở nơi không chạy được JavaScript, còn trên trang web thì dùng Face." />
          </Sec>

          <Sec id="props" title={t("Tuỳ chọn")} eyebrow={t("Tham chiếu")}>
            <RefTable head={[t("Tên"), t("Kiểu"), t("Mặc định"), t("Ý nghĩa")]} widths={[16, 28, 13, 43]} rows={props} codeCols={[1, 2]} />
          </Sec>
          <Sec id="methods" title={t("Phương thức")}>
            <RefTable head={[t("Phương thức"), t("Việc")]} widths={[36, 64]} rows={methods} codeCols={[]} />
          </Sec>
          <Sec id="events" title={t("Sự kiện")}>
            <RefTable head={[t("Sự kiện"), t("Kiểu"), t("Khi nào")]} widths={[18, 28, 54]} rows={events} codeCols={[1]} />
          </Sec>

          <Sec id="faq" title={t("Câu hỏi thường gặp")} eyebrow={t("Khác")}>
            <Faq items={faq.map(([q, a]) => [t(q), t(a)])} />
          </Sec>

          <Feedback
            title={t("Trang này có giúp được bạn không?")}
            msgs={["Bấm một gương mặt để trả lời.", "Cảm ơn bạn! Thảo Vy vui cả ngày.", "Cảm ơn! Nhóm sẽ viết rõ hơn.", "Tiếc quá. Kể cho nhóm nghe trên GitHub nhé."].map((m) => t(m))}
            opts={[{ img: HU.happy, label: t("Có") }, { img: HU.thinking, label: t("Tạm") }, { img: HU.sad, label: t("Chưa") }]}
          />
          {/* Trang trước theo thứ tự trên thanh điều hướng. Tài liệu là mục cuối nên không có trang sau. */}
          <nav aria-label={t("Trang trước", "Previous page")} className="grid-cols-1 mt-5 grid gap-3.5 sm:grid-cols-2">
            <Link href={href(lang, "styles")} rel="prev" className="dc-pager group">
              <span className="dc-pager-k"><ArrowLeft aria-hidden="true" className="dc-pager-ic size-4" />{t("Trước", "Previous")}</span>
              <span className="dc-pager-t">{t("Phong cách")}</span>
              <span className="dc-pager-d">{t("9 bộ phong cách cho cùng một gương mặt", "9 style packs for the same face")}</span>
            </Link>
          </nav>
        </div>

        {/* ---- cột phải: trên trang này + trợ giúp */}
        <aside aria-label={t("Trên trang này")} className="self-start pt-2 lg:col-start-2 xl:sticky xl:top-5 xl:col-start-auto">
          <p className="mt-0 mb-2.5 text-[13px] font-extrabold text-ink">{t("Trên trang này")}</p>
          {onPage.map(([id, x]) => (
            <a key={id} href={`#${id}`} className="block border-l-2 border-line py-[5px] pl-3 text-[13px] font-bold text-ink2 no-underline">{t(x)}</a>
          ))}
          <div className="mt-[26px] rounded-[20px] bg-bg2 p-4 text-center">
            <img src={IMG.catCurious} alt="" width={76} height={76} className="mx-auto size-[76px] animate-[pk-float_5s_ease-in-out_infinite]" />
            <p className="mt-1.5 mb-0 font-display text-[15px] font-extrabold text-ink">{t("Kẹt ở đâu?")}</p>
            <p className="mt-1 mb-2.5 text-[12.5px] leading-[1.5] font-semibold text-ink2">{t("Hỏi trên GitHub, cả nhóm thường trả lời trong ngày.")}</p>
            <a href={GITHUB_ISSUES} className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-surf px-3.5 text-[12.5px] font-extrabold text-ink no-underline shadow-line">
              <GithubIcon />{t("Thảo luận")}
            </a>
          </div>
          <a href={githubSource("src/components/pages/docs/index.tsx")} className="mt-2 block py-1.5 text-[12.5px] font-bold text-ink2 no-underline">{t("Sửa trang này trên GitHub →")}</a>
        </aside>
      </div>
    </div>
  );
}
