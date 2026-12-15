/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight, Check, Clapperboard, Clock, Gift, BriefcaseBusiness } from "lucide-react";
import { href, makeT, type Lang } from "@/i18n";
import { face } from "@/lib/faces";
import { GITHUB_NEW_ISSUE } from "@/lib/links";
import { cn } from "@/lib/utils";
import { SparkleIcon } from "@/components/site/icons";
import { Eyebrow, H2, PANEL, Section, type Pair } from "../people/shared/ui";
import { CHECKOUT, FAQ, FEATURES, FOLLOW_URL, IMG, LIFE_ITEMS, LINEUP, ON_SALE, PACKS, POLICY_FINAL, ROWS, YEAR_ITEMS, type Cell } from "./data";
import { CtaButtons, CurrencyProvider, CurrencyToggle, Faq, PlanPrice } from "./pricing";

const ICON = { export: Clapperboard, new: Gift, biz: BriefcaseBusiness };

// Thẻ trọn đời đảo màu so với nền: sáng thì thẻ sẫm, tối thì thẻ sáng.
// Vòng focus trong thẻ đổi sang màu nhấn của thẻ, vì màu focus chung chìm trên nền đảo màu.
const LIFE = {
  card: "bg-inv text-inv-ink shadow-inv [&_*:focus-visible]:outline-inv-acc",
  muted: "text-inv-muted",
  acc: "text-inv-acc",
  line: "border-inv-line",
  chk: "bg-inv-chk text-inv-acc",
};
const TINT = "bg-tint";
const LAZY = { loading: "lazy", decoding: "async" } as const;

/** Nút mua của một gói. Chưa có trang thanh toán thì hiện "Sắp mở bán", không giả làm nút bấm được. */
function BuyAction({ plan, label, soon }: { plan: "year" | "life"; label: string; soon: string }) {
  const url = CHECKOUT[plan];
  const life = plan === "life";
  if (url)
    return (
      <a
        href={url}
        className={cn(
          "mt-6 inline-flex h-[52px] items-center justify-center gap-2 rounded-full text-base font-extrabold no-underline",
          life ? "hm-buy" : "hm-buy2 bg-surf text-ink shadow-[0_0_0_2px_var(--w-ink)]",
        )}
      >
        {label}
        {life && <ArrowRight className="size-[15px]" strokeWidth={2.4} aria-hidden="true" />}
      </a>
    );
  return (
    <p className={cn("mt-6 mb-0 flex h-[52px] items-center justify-center gap-2 rounded-full border-2 border-dashed text-base font-extrabold", life ? "border-inv-muted/50 text-inv-ink" : "border-ink2/40 text-ink2")}>
      <Clock className="size-4" strokeWidth={2.4} aria-hidden="true" />
      {soon}
    </p>
  );
}

/** Bạn blob cam của logo "Lấp ló" bám tay lên mép thẻ trọn đời. */
function PeekBlob() {
  const hand = "var(--w-acc)";
  return (
    <svg aria-hidden="true" width="96" height="69" viewBox="0 0 64 46" className="absolute -top-[63px] right-[52px] overflow-visible">
      <path d="M13 42C13 21 21.5 9.3 32 9.3s19 11.7 19 32.7z" fill={hand} />
      <g className="pk-glance">
        <g className="pk-blink"><ellipse cx="25.5" cy="23.6" rx="3.8" ry="5" fill="#24201f" /></g>
        <g className="pk-blink"><ellipse cx="38.5" cy="23.6" rx="3.8" ry="5" fill="#24201f" /></g>
        <circle cx="26.7" cy="21.2" r="1.4" fill="#ffffff" />
        <circle cx="39.7" cy="21.2" r="1.4" fill="#ffffff" />
      </g>
      <ellipse cx="19.5" cy="30.5" rx="3" ry="1.8" fill="#ffb3a0" />
      <ellipse cx="44.5" cy="30.5" rx="3" ry="1.8" fill="#ffb3a0" />
      {[[8.6, 42], [13.4, 41.4], [50.6, 41.4], [55.4, 42]].map(([cx, cy]) => (
        <ellipse key={cx} cx={cx} cy={cy} rx="2.9" ry="2.6" fill={hand} stroke="#24201f" strokeWidth="1.6" />
      ))}
    </svg>
  );
}

function Items({ list, chk, className }: { list: string[]; chk: string; className?: string }) {
  return (
    <ul className={cn("mt-[26px] mb-0 grid list-none gap-[13px] border-t pt-[22px] pl-0", className)}>
      {list.map((x) => (
        <li key={x} className="flex items-start gap-3 text-[15px] leading-[1.45] font-bold">
          <span aria-hidden="true" className={cn("grid size-[22px] flex-none place-items-center rounded-full", chk)}>
            <Check className="size-3" strokeWidth={3.4} />
          </span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

/** Bảng so sánh cho điện thoại: tên ba gói ghim trên đầu, mỗi tính năng một dòng, ba ô giá trị bên dưới. */
function MobileCompare({ plans, rows, cell }: { plans: string[]; rows: (readonly [string, Cell[]])[]; cell: (c: Cell, life: boolean) => React.ReactNode }) {
  return (
    <div className={cn(PANEL, "mt-[26px] overflow-clip rounded-[28px] md:hidden")}>
      <div aria-hidden="true" className="sticky top-0 z-10 grid grid-cols-3 border-b border-line bg-surf">
        {plans.map((name, i) => (
          <span key={name} className={cn("px-2 py-3.5 text-center font-display text-[15px] leading-tight font-extrabold", i === 2 ? cn("text-brand-text", TINT) : "text-ink")}>{name}</span>
        ))}
      </div>
      <dl className="m-0">
        {rows.map(([label, cells]) => (
          <div key={label} className="border-b border-line last:border-b-0">
            <dt className="px-5 pt-4 text-[15px] leading-[1.4] font-bold text-ink">{label}</dt>
            <dd className="m-0 grid grid-cols-3 items-center pt-2.5 pb-4 text-center">
              {cells.map((c, i) => (
                <span key={i} className="px-1.5">
                  <span className="sr-only">{plans[i]}: </span>
                  {cell(c, false)}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function PremiumPage({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const tt = (p: Pair) => t(p[0], p[1]);
  const plans = [t("Miễn phí", "Free"), t("1 năm", "1 year"), t("Trọn đời", "Lifetime")];

  const cell = (c: Cell, life: boolean) => {
    if (c === "y")
      return (
        <span role="img" aria-label={t("Có", "Included")} className={cn("inline-grid size-[26px] place-items-center rounded-full text-brand-text", life ? "bg-surf" : TINT)}>
          <Check className="size-3" strokeWidth={3.4} aria-hidden="true" />
        </span>
      );
    if (c === "n") return <span role="img" aria-label={t("Không có", "Not included")} className="inline-block h-[3px] w-3.5 rounded-sm bg-dash align-middle" />;
    return <span className={cn("text-[14.5px] leading-[1.35] font-extrabold", life ? "text-brand-text" : "text-ink")}>{tt(c)}</span>;
  };

  return (
    <CurrencyProvider lang={lang}>
      {/* Đầu trang */}
      <Section className="flex flex-col items-center pt-14 text-center">
        <Eyebrow>Winkuri Premium</Eyebrow>
        <h1 className="mt-5 mb-0 max-w-[960px] font-display text-[clamp(42px,8vw,72px)] leading-[1.04] font-extrabold tracking-[-0.035em] text-ink">
          {t("Một năm hay trọn đời,", "One year or forever,")}
          <br />
          {t("mặt nào cũng", "every face")}{" "}
          <img className="pk-lift inline-block size-[1.15em] align-[-0.25em]" src={IMG.hero} alt="" />{" "}
          {t("cười.", "smiles.")}
        </h1>
        <p className="mt-[22px] mb-0 max-w-[640px] text-[clamp(16px,2.2vw,18px)] leading-[1.65] font-semibold text-ink2">
          {t(
            "Premium mở khoá 174 nhân vật vẽ tay trong Anime, Chibi và 9 bộ phong cách, cho xuất ảnh động, và tặng luôn mọi bộ mới. Trả theo năm cho nhẹ, hoặc trả một lần rồi quên luôn chuyện gia hạn.",
            "Premium unlocks 174 hand-drawn characters across Anime, Chibi and 9 style packs, adds animated export, and brings every new pack. Pay yearly to start light, or pay once and never think about renewals again.",
          )}
        </p>
        <CurrencyToggle label={t("Xem giá bằng", "Show prices in")} group={t("Chọn đơn vị tiền", "Choose a currency")} />
      </Section>

      {/* Hai gói */}
      <Section id="plans" className="pt-24">
        <div className="mx-auto flex max-w-[940px] flex-wrap items-stretch gap-6 max-sm:gap-[88px]">
          <article className={cn(PANEL, "flex min-w-0 flex-[1_1_380px] flex-col px-[34px] pt-[34px] pb-[30px] text-ink max-sm:px-6")}>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h2 className="m-0 font-display text-[30px] leading-[1.1] font-extrabold tracking-[-0.02em]">{t("1 năm", "1 year")}</h2>
                <p className="mt-2 mb-0 text-[15px] leading-[1.5] font-semibold text-ink2">{t("Cho dự án đang chạy, muốn dùng thử cả kho trước.", "For a live project that wants the whole shelf first.")}</p>
              </div>
              <img className="pk-lift -mt-3.5 h-[86px] w-[66px] flex-none" src={IMG.year} alt={t("Cam, nhóc chibi tò mò", "Cam, a curious chibi")} />
            </div>
            <PlanPrice plan="year" per={t("/ năm", "/ year")} perClass="text-ink2" subClass="text-ink2" />
            <BuyAction plan="year" label={t("Mua gói 1 năm", "Get 1 year")} soon={t("Sắp mở bán", "Coming soon")} />
            <Items list={YEAR_ITEMS.map(tt)} chk={cn(TINT, "text-brand-text")} className="border-line" />
            <p className="mt-auto mb-0 pt-[22px] text-[13.5px] leading-[1.5] font-semibold text-ink2">
              {t("Hết hạn vẫn giữ nguyên ảnh đã xuất và nhân vật đã dùng trong sản phẩm.", "When it ends, your exports and shipped characters stay yours.")}
            </p>
          </article>

          <article className={cn("relative flex min-w-0 flex-[1_1_380px] flex-col rounded-[32px] px-[34px] pt-[34px] pb-[30px] max-sm:px-6", LIFE.card)}>
            <PeekBlob />
            <div>
              <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-brand px-3 text-[12.5px] font-extrabold text-brand-ink">
                <SparkleIcon size={13} />
                {t("Đáng tiền nhất", "Best value")}
              </span>
              <h2 className="mt-3.5 mb-0 font-display text-[30px] leading-[1.1] font-extrabold tracking-[-0.02em]">{t("Trọn đời", "Lifetime")}</h2>
              <p className={cn("mt-2 mb-0 text-[15px] leading-[1.5] font-semibold", LIFE.muted)}>{t("Trả một lần, dùng mãi, nhận cả những bộ chưa vẽ.", "Pay once, keep it forever, even the packs not drawn yet.")}</p>
            </div>
            <PlanPrice plan="life" per={t("một lần", "one time")} perClass={LIFE.muted} subClass={LIFE.acc} />
            <BuyAction plan="life" label={t("Mua trọn đời", "Get lifetime")} soon={t("Sắp mở bán", "Coming soon")} />
            <Items list={LIFE_ITEMS.map(tt)} chk={LIFE.chk} className={LIFE.line} />
            <p className={cn("mt-auto mb-0 pt-[22px] text-[13.5px] leading-[1.5] font-semibold", LIFE.muted)}>
              {t("Không gia hạn, không phí ẩn. Đang dùng gói năm thì được trừ tiền đã trả.", "No renewals, no hidden fees. On a yearly plan? What you paid comes off.")}
            </p>
          </article>
        </div>

        {!ON_SALE && (
          <p className="mx-auto mt-6 mb-0 max-w-[620px] text-center text-[14.5px] leading-[1.6] font-semibold text-ink2">
            {t("Premium chưa mở bán. Giá và chính sách trên trang là dự kiến, sẽ chốt khi mở bán.", "Premium is not on sale yet. Prices and policies on this page are planned and will be final at launch.")}{" "}
            <a href={FOLLOW_URL} className="font-extrabold text-brand-text underline decoration-2 underline-offset-[3px]">
              {t("Theo dõi trên GitHub", "Follow on GitHub")}
            </a>{" "}
            {t("để biết ngày mở bán.", "to hear when it opens.")}
          </p>
        )}

        {/* Phần miễn phí */}
        <div className="mx-auto mt-6 flex max-w-[940px] flex-wrap items-center gap-x-[22px] gap-y-4 rounded-3xl bg-code px-[22px] py-[18px] shadow-line">
          <img {...LAZY} className="pk-lift size-14 flex-none" src={IMG.free} alt={t("Thảo Vy đang vui", "Thảo Vy, happy")} />
          <div className="min-w-0 flex-[1_1_380px]">
            <p className="m-0 font-display text-[17px] leading-[1.3] font-extrabold text-ink">{t("Phần lõi vẫn miễn phí, mãi mãi.", "The core stays free, forever.")}</p>
            <p className="mt-1 mb-0 text-[14.5px] leading-[1.5] font-semibold text-ink2">
              {t("10 loài, 26 biểu cảm, mắt nhìn theo con trỏ và chế độ gương. Mã nguồn mở, giấy phép MIT.", "10 species, 26 expressions, eyes that follow the cursor and mirror mode. Open source, MIT licence.")}
            </p>
          </div>
          <code className="inline-flex h-[42px] flex-none items-center rounded-full bg-surf px-4 font-mono text-sm font-medium text-ink shadow-line">
            npm i&nbsp;<span className="text-brand-text">winkuri</span>
          </code>
        </div>
      </Section>

      {/* Premium có gì */}
      <Section id="packs" className="pt-[100px]">
        <H2>{t("Premium có gì trong túi", "What is in the Premium bag")}</H2>
        <p className="mt-2.5 mb-0 text-[15.5px] leading-[1.6] font-semibold text-ink2">
          {t("Ba bộ nhân vật vẽ tay, cộng ba thứ giúp bạn mang chúng đi khắp nơi.", "Three hand-drawn character packs, plus three things that let you take them anywhere.")}
        </p>
        <div className="mt-[26px] grid gap-4 md:grid-cols-3">
          {PACKS.map((p) => (
            <article key={p.route} className={cn(PANEL, "flex min-w-0 flex-col rounded-[28px] px-[18px] pt-[18px] pb-[22px]")}>
              <div role="img" aria-label={tt(p.alt)} className="flex h-[156px] items-center justify-center rounded-[22px] bg-code shadow-[inset_0_0_0_1px_var(--w-line)]">
                {p.imgs.map(([id, r]) => (
                  <span key={id} className="-mx-2.5 block" style={{ transform: `rotate(${r}deg)` }}>
                    <img {...LAZY} className="pk-lift block" src={face(id)} alt="" style={{ width: p.w, height: p.h }} />
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-baseline gap-2.5 px-1.5 pt-[18px]">
                <h3 className="m-0 font-display text-[22px] leading-[1.15] font-extrabold text-ink">{tt(p.title)}</h3>
                <span className="text-[13px] font-extrabold text-brand-text">{tt(p.count)}</span>
              </div>
              <p className="mt-2 mb-0 px-1.5 text-[14.5px] leading-[1.55] font-semibold text-ink2">{tt(p.desc)}</p>
              <Link href={href(lang, p.route)} className="mx-1.5 mt-2 inline-flex min-h-9 items-center gap-1.5 text-[14.5px] font-extrabold text-brand-text no-underline">
                {tt(p.link)}
                <ArrowRight className="size-[15px]" strokeWidth={2.4} aria-hidden="true" />
              </Link>
            </article>
          ))}
          {FEATURES.map((f) => {
            const I = ICON[f.icon];
            return (
              <article key={f.icon} className="flex min-w-0 items-start gap-4 rounded-[26px] bg-code p-[22px] shadow-line">
                <span aria-hidden="true" className={cn("grid size-[46px] flex-none place-items-center rounded-[15px] text-brand-text", TINT)}>
                  <I className="size-[22px]" strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <h3 className="m-0 font-display text-lg leading-[1.25] font-extrabold text-ink">{tt(f.title)}</h3>
                  <p className="mt-1.5 mb-0 text-sm leading-[1.55] font-semibold text-ink2">{tt(f.desc)}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Bảng so sánh */}
      <Section id="compare" className="pt-[100px]">
        <H2>{t("So từng dòng", "Line by line")}</H2>
        <p className="mt-2.5 mb-0 text-[15.5px] leading-[1.6] font-semibold text-ink2">{t("Ba cột, không có chữ nhỏ.", "Three columns, no small print.")}</p>
        <MobileCompare plans={plans} rows={ROWS.map(([label, ...cells]) => [tt(label), cells] as const)} cell={cell} />
        <div tabIndex={0} role="region" aria-label={t("Bảng so sánh ba gói", "Comparison of the three plans")} className={cn(PANEL, "mt-[26px] hidden overflow-x-auto rounded-[28px] md:block")}>
          <table className="t w-full min-w-[720px] rounded-[28px]">
            <thead>
              <tr>
                <th scope="col" className="w-[40%] border-b border-line px-6 pt-[22px] pb-[18px] text-left text-[13px] font-extrabold tracking-[.06em] text-ink2 uppercase">{t("Tính năng", "Feature")}</th>
                {plans.map((name, i) => (
                  <th key={name} scope="col" className={cn("w-[20%] border-b border-line px-6 pt-[22px] pb-[18px] text-center font-display text-[17px] font-extrabold", i === 2 ? cn("text-brand-text", TINT) : "text-ink")}>{name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, ...cells]) => (
                <tr key={label[0]}>
                  <th scope="row" className="border-b border-line px-6 py-4 text-left text-[15px] leading-[1.4] font-bold text-ink">{tt(label)}</th>
                  {cells.map((c, i) => (
                    <td key={i} className={cn("border-b border-line px-6 py-4 text-center", i === 2 && TINT)}>{cell(c, i === 2)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Hỏi đáp */}
      <Section id="faq" className="pt-[100px]">
        <H2>{t("Hỏi nhanh, đáp gọn", "Quick answers")}</H2>
        <p className="mt-2.5 mb-0 text-[15.5px] leading-[1.6] font-semibold text-ink2">
          {t("Chưa thấy câu của bạn? ", "Question not here? ")}
          <a href={GITHUB_NEW_ISSUE} className="font-extrabold text-brand-text underline decoration-2 underline-offset-[3px]">{t("Mở một issue trên GitHub", "Open an issue on GitHub")}</a>
          {t(", bọn mình trả lời ở đó.", " and we will answer there.")}
        </p>
        {!POLICY_FINAL && (
          <p className="mt-2 mb-0 text-[14.5px] leading-[1.6] font-bold text-brand-text">
            {t("Các chính sách dưới đây là dự kiến và sẽ chốt khi mở bán.", "The policies below are planned and will be final at launch.")}
          </p>
        )}
        <Faq items={FAQ.map(([q, a]) => [tt(q), tt(a)])} />
      </Section>

      {/* Dải cuối trang */}
      <Section className="pt-[100px]">
        <div className="relative flex flex-col items-center overflow-hidden rounded-[36px] bg-band px-10 pt-[60px] text-center shadow-[0_0_0_1px_var(--w-band-line)] max-sm:px-5">
          <h2 className="m-0 max-w-[760px] font-display text-[clamp(34px,6vw,48px)] leading-[1.08] font-extrabold tracking-[-0.03em] text-ink">
            {t("Cả kho mặt đang chờ bạn.", "A whole shelf of faces is waiting.")}
          </h2>
          <p className="mt-3.5 mb-0 max-w-[560px] text-[17px] leading-[1.6] font-semibold text-ink2">
            {ON_SALE
              ? t("Mua hôm nay thì bộ tiếp theo, và bộ sau nữa, cũng tự về tay.", "Buy today and the next pack, and the one after, simply arrive.")
              : t("Mua lúc mở bán thì bộ tiếp theo, và bộ sau nữa, cũng tự về tay.", "Buy when sales open and the next pack, and the one after, simply arrive.")}
          </p>
          <CtaButtons
            life={ON_SALE ? t("Mua trọn đời ·", "Get lifetime ·") : t("Xem gói trọn đời ·", "See lifetime ·")}
            year={ON_SALE ? t("Gói 1 năm ·", "1 year ·") : t("Xem gói 1 năm ·", "See 1 year ·")}
          />
          <div role="img" aria-label={t("Chín bé chibi đứng xếp hàng trên kệ gỗ", "Nine chibi figures lined up on a wooden shelf")} className="mt-11 flex flex-col items-center self-stretch">
            <div className="relative -mb-1.5 flex max-w-full items-end justify-center gap-2 overflow-hidden">
              {LINEUP.map(([id, r], i) => (
                <span key={id} className={cn("block flex-none origin-bottom", i >= 5 && "max-md:hidden", i >= 3 && "max-sm:hidden")} style={{ transform: `rotate(${r}deg)` }}>
                  <img {...LAZY} className="pk-lift block h-[120px] w-[92px]" src={face(id)} alt="" />
                </span>
              ))}
            </div>
            <div className="-mx-10 h-[18px] self-stretch bg-shelf shadow-[inset_0_-6px_0_var(--w-shelf-edge)] max-sm:-mx-5" />
          </div>
        </div>
      </Section>
    </CurrencyProvider>
  );
}
