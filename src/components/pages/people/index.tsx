import { makeT, type Lang } from "@/i18n";
import { ACCS, AGES, CAST, HAIRS, IMG, PHOTO, SKINS } from "./data";
import { CastGrid } from "./shared/cast-grid";
import { ScaleBox } from "./shared/scale-box";
import { Bubble, CareSection, Eyebrow, H1, H2, HeroLinks, Kw, Lead, PANEL, Section, Stats, Str, type Pair } from "./shared/ui";

const nbsp = " ";

export function PeoplePage({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const tt = (p: Pair) => t(p[0], p[1]);
  const ageL = Object.fromEntries(AGES.map((a) => [a.id, tt(a.label)]));

  // Đầu trang: chữ bên trái, ảnh cả nhà bên phải.
  const hero = (
    <Section className="flex flex-wrap items-center gap-10 pt-10">
      <div className="min-w-0 max-w-[520px] flex-[1_1_400px]">
        <Eyebrow>{t("Mới · nhân vật người", "New · people")}</Eyebrow>
        <H1>
          {t("Mỗi người", "Everyone,")}
          <br />
          {t("một vẻ.", "their own way.")}
        </H1>
        <Lead>
          {t(
            "Em bé mới mọc chỏm tóc, ông bà đeo kính lão, khăn trùm, nón lá, tóc afro, tóc tết. Bốn mươi gương mặt chung một nét vẽ Winkuri, vẫn nhìn theo con trỏ và đổi cảm xúc như mọi nhân vật khác.",
            "Babies with a single tuft, grandparents in reading glasses, hijabs, nón lá hats, afros and box braids. Forty faces in one Winkuri line, and every one still follows your cursor and changes mood.",
          )}
        </Lead>
        <HeroLinks primary={[t("Xem cả dàn", "Meet the cast"), "#cast"]} secondary={[t("Ghép một người", "Build a person"), "#parts"]} />
      </div>
      <ScaleBox
        w={600}
        h={352}
        role="img"
        aria-label={t("Ảnh cả nhà: ông bà, bố mẹ và trẻ con nhà Winkuri", "Family photo: grandparents, grown-ups and kids of Winkuri")}
        className="flex-[1_1_600px] max-sm:mt-6"
      >
        <div aria-hidden="true" className="absolute right-2.5 -bottom-1.5 left-[30px] h-10 rounded-[50%] bg-hill" />
        {PHOTO.map((p, i) => (
          <img
            key={i}
            className="pk-lift absolute"
            src={p.img}
            alt=""
            style={{ left: p.left, top: p.top, width: p.size, height: p.size, ["--r" as string]: `${p.r}deg`, animation: `pk-breathe ${p.dur}s ${p.delay}s ease-in-out infinite` }}
          />
        ))}
        <Bubble style={{ left: 396, top: -26 }}>{t("Chụp tấm hình cả nhà nào!", "Everyone, say cheese!")}</Bubble>
      </ScaleBox>
    </Section>
  );

  const stats: [string, string][] = [
    [t(`${CAST.length} nhân vật mẫu`, `${CAST.length} sample people`), "var(--w-acc)"],
    [t(`${HAIRS.length} kiểu tóc`, `${HAIRS.length} hair styles`), "var(--w-sun)"],
    [t(`${SKINS.length} màu da`, `${SKINS.length} skin tones`), "#a26a43"],
    [t("4 độ tuổi", "4 ages"), "#6fc3df"],
    [t(`${ACCS.length} phụ kiện mới`, `${ACCS.length} new accessories`), "#b5e48c"],
  ];

  // Một người qua bốn tuổi.
  const arrow = (
    <svg aria-hidden="true" width="44" height="20" viewBox="0 0 44 20" fill="none" stroke="var(--w-acc)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="hidden flex-none md:block">
      <path d="M3 12c10-8 26-8 36 0" />
      <path d="M32 6l7 6-8 3" />
    </svg>
  );
  const ages = (
    <Section className="pt-[72px]">
      <div className={`${PANEL} px-5 pt-7 pb-7 sm:px-9 sm:pt-8 sm:pb-[30px]`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[560px]">
            <H2>{t("Một người, bốn tuổi", "One person, four ages")}</H2>
            <p className="mt-2.5 mb-0 text-[15.5px] leading-[1.6] font-semibold text-ink2">
              {t(
                "Hạnh lúc mới sinh, lúc đi học, lúc đi làm và khi lên chức bà. Em bé và trẻ con có mắt to, hạ thấp, miệng nhỏ. Người già có chân chim, bọng mắt và rãnh cười.",
                "Hạnh as a baby, a schoolkid, a grown-up and a grandma. Babies and kids get bigger, lower eyes and a smaller mouth. Elders get crow's feet, softer lids and smile lines.",
              )}
            </p>
          </div>
          <span className="text-[13.5px] leading-[normal] font-bold text-ink2">{t("Chỉ đổi một tham số", "One setting changes")}</span>
        </div>
        <div className="mt-[26px] grid grid-cols-2 gap-x-1.5 gap-y-6 md:flex md:flex-wrap md:items-center md:justify-between">
          {AGES.map((a, i) => (
            <div key={a.id} className="contents">
              {i > 0 && arrow}
              <figure className="m-0 flex flex-col items-center gap-2">
                <img loading="lazy" decoding="async" className="pk-lift size-[120px] sm:size-[150px]" src={a.img} alt={`Hạnh, ${ageL[a.id].toLowerCase()}`} />
                <figcaption className="font-display text-[17px] leading-[normal] font-extrabold text-ink">{ageL[a.id]}</figcaption>
                <code className="rounded-lg bg-code px-[9px] py-[3px] font-mono text-xs leading-[normal] font-medium text-brand-text shadow-line">age=&quot;{a.id}&quot;</code>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );

  // Cả dàn, lọc theo tuổi.
  const counts = Object.fromEntries(AGES.map((a) => [a.id, CAST.filter((c) => c.age === a.id).length]));
  const cast = (
    <CastGrid
      className="pt-20"
      title={t("Cả dàn", "The cast")}
      sub={t("chọn tuổi để lọc", "filter by age")}
      groupLabel={t("Lọc theo tuổi", "Filter by age")}
      chips={[{ id: "all", label: t("Tất cả", "Everyone"), n: String(CAST.length) }, ...AGES.map((a) => ({ id: a.id, label: ageL[a.id], n: String(counts[a.id]) }))]}
      img={{ w: 104, h: 104, mt: 6 }}
      cards={CAST.map((c) => ({
        id: c.id,
        group: c.age,
        badge: ageL[c.age],
        img: c.img,
        name: c.name,
        alt: `${c.name}, ${tt(c.desc).toLowerCase()}`,
        lines: [
          { text: tt(c.desc), tone: "muted" as const },
          { text: tt(c.mood), tone: "accentSm" as const },
        ],
      }))}
    />
  );

  // Ghép từ từng mảnh.
  const tile = "relative m-0 flex flex-col items-center gap-1 rounded-[20px] bg-bg2 px-1 pt-3 pb-2.5";
  const tileGrid = "grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(112px,1fr))]";
  const sub = (s: string) => <h3 className="mt-[34px] mb-3.5 font-display text-[18px] leading-[normal] font-extrabold text-ink">{s}</h3>;
  const parts = (
    <Section id="parts" className="pt-[84px]">
      <H2 sub={t("tóc, màu da và phụ kiện đều là tham số", "hair, skin and accessories are all settings")}>{t("Ghép từ từng mảnh", "Built from parts")}</H2>
      <div className={`${PANEL} mt-6 px-5 pt-1.5 pb-6 sm:px-8 sm:pb-8`}>
        {sub(t(`Kiểu tóc · ${HAIRS.length}`, `Hair · ${HAIRS.length}`))}
        <div className={tileGrid}>
          {HAIRS.map((h) => (
            <figure key={h.id} className={tile}>
              {h.isNew && (
                <span className="absolute top-1.5 right-1.5 rounded-full bg-sun px-[7px] py-0.5 text-xs leading-[normal] font-extrabold tracking-[.02em] text-[#24201f]">{t("mới", "new")}</span>
              )}
              <img loading="lazy" decoding="async" className="pk-lift size-20" src={h.img} alt="" />
              <figcaption className="text-[13px] leading-[normal] font-extrabold text-ink">{tt(h.label)}</figcaption>
              <code className="font-mono text-[11px] leading-[normal] font-medium text-ink2">{h.id}</code>
            </figure>
          ))}
        </div>
        {sub(t(`Màu da · ${SKINS.length}`, `Skin tones · ${SKINS.length}`))}
        <div className="grid grid-cols-5 gap-x-0.5 gap-y-4 sm:grid-cols-7 lg:grid-cols-14">
          {SKINS.map((s) => (
            <figure key={s.hex} className="m-0 flex min-w-0 flex-col items-center gap-2">
              <img loading="lazy" decoding="async" className="pk-lift aspect-square w-full max-w-[74px]" src={s.img} alt="" />
              <span aria-hidden="true" className="size-[22px] rounded-full shadow-line" style={{ background: s.hex }} />
              <code className="font-mono text-[11.5px] leading-[normal] font-medium text-ink2">{s.hex}</code>
            </figure>
          ))}
        </div>
        {sub(t(`Phụ kiện mới · ${ACCS.length}`, `New accessories · ${ACCS.length}`))}
        <div className={tileGrid}>
          {ACCS.map((a) => (
            <figure key={a.id} className={tile}>
              <img loading="lazy" decoding="async" className="pk-lift size-20" src={a.img} alt="" />
              <figcaption className="text-[13px] leading-[normal] font-extrabold text-ink">{tt(a.label)}</figcaption>
              <code className="font-mono text-[11px] leading-[normal] font-medium text-ink2">{a.id}</code>
            </figure>
          ))}
        </div>
        <div className="mt-[30px] flex flex-wrap items-center gap-[22px]">
          <img loading="lazy" decoding="async" src={IMG.p23} alt={t("Bà Năm, tóc uốn bạc, kính tròn", "Bà Năm, silver perm, round glasses")} className="size-24" style={{ animation: "pk-float 5s ease-in-out infinite" }} />
          <div className="min-w-0 flex-[1_1_560px] overflow-x-auto rounded-[18px] bg-code px-5 py-[18px] shadow-line">
            <code className="block font-mono text-sm leading-[1.8] font-medium whitespace-nowrap text-ink">
              <Kw>&lt;Face</Kw> name=<Str>Bà Năm</Str> age=<Str>elder</Str> hair=<Str>perm</Str>
              <br />
              {nbsp.repeat(5)} hairColor=<Str>#ece6da</Str> acc={"{["}
              <Str>glassesRound</Str>
              {"]}"} <Kw>/&gt;</Kw>
            </code>
          </div>
          <p className="m-0 flex-[1_1_220px] text-[14.5px] leading-[1.6] font-semibold text-ink2">
            {t("Không chọn gì thì cái tên tự quyết định tất cả, như trước giờ.", "Leave them out and the name decides everything, as it always has.")}
          </p>
        </div>
      </div>
    </Section>
  );

  // Nguyên tắc vẽ người.
  const care = (
    <CareSection
      title={t("Vẽ người cho tử tế", "Drawing people with care")}
      rules={[
        {
          img: IMG.p11,
          title: t("Màu da là màu, không phải trò đùa", "Skin is a colour, not a joke"),
          text: t("Mọi tông da dùng chung một nét và một kiểu đổ bóng. Không phóng đại môi, mũi hay mắt theo sắc tộc.", "Every skin tone gets the same line and the same shading. No features are exaggerated by ethnicity."),
        },
        {
          img: IMG.p21,
          title: t("Trang phục văn hoá vẽ cho đúng", "Cultural dress, drawn right"),
          text: t("Khăn trùm ôm gọn khuôn mặt, nón lá có nan và quai, bindi nằm giữa trán. Không biến chúng thành đồ hoá trang.", "The hijab frames the face, the nón lá has its ribs and strap, the bindi sits mid-brow. None of it is a costume."),
        },
        {
          img: IMG.p26,
          title: t("Tuổi nào cũng dễ thương", "Every age is lovable"),
          text: t("Nếp nhăn để kể chuyện, không để chê. Ông bà cũng cười toe, nháy mắt và thả tim như ai.", "Wrinkles tell a story, not a punchline. Grandparents grin, wink and heart-eye like everyone else."),
        },
      ].map((r) => ({ ...r, w: 72, h: 72 }))}
    />
  );

  return (
    <div className="overflow-x-clip">
      {hero}
      <Stats items={stats} />
      {ages}
      {cast}
      {parts}
      {care}
    </div>
  );
}
