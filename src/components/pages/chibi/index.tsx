import { makeT, type Lang } from "@/i18n";
import { CAST, EXPR, IMG, POSES, SHELF, THEMES, TRIO } from "./data";
import { CastGrid } from "../people/shared/cast-grid";
import { ScaleBox } from "../people/shared/scale-box";
import { Bubble, CareSection, CodeBox, Eyebrow, ExprGrid, H1, H2, HeroLinks, Kw, Lead, PANEL, Section, Stats, Str, type Pair } from "../people/shared/ui";

/** Tỉ lệ cao/rộng của hình toàn thân. */
const FIG = 292 / 224;

/** Tấm ván kệ gỗ; tối thì gỗ sẫm hơn. */
function Plank({ top }: { top: number }) {
  return (
    <div
      aria-hidden="true"
      className="absolute right-0 left-0 h-4 rounded-lg bg-[#e8c9a0] shadow-[inset_0_-5px_0_#c99b66] dark:bg-[#6b4a2e] dark:shadow-[inset_0_-5px_0_#4a3226]"
      style={{ top }}
    />
  );
}

export function ChibiPage({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const tt = (p: Pair) => t(p[0], p[1]);
  const thL = Object.fromEntries(THEMES.map((x) => [x.id, tt(x.label)]));

  // Kệ đồ chơi: hai tầng tượng chibi đứng trên kệ gỗ.
  const hero = (
    <Section className="flex flex-wrap items-center gap-11 pt-10">
      <div className="min-w-0 max-w-[500px] flex-[1_1_400px]">
        <Eyebrow>{t("Mới · nét vẽ chibi", "New · chibi art")}</Eyebrow>
        <H1>
          {t("Bé xíu,", "Tiny bodies,")}
          <br />
          {t("cảm xúc to đùng.", "huge feelings.")}
        </H1>
        <Lead>
          {t("Đặt ", "Set ")}
          <code>art=&quot;chibi&quot;</code>
          {t(
            " là đầu tròn bầu như bánh mochi, mắt chiếm gần nửa mặt, mũi biến mất, má ửng hai đốm hồng. Ghép thêm thân tí hon chỉ cỡ nửa cái đầu là thành một bé tượng đứng trên kệ. Vẫn nhìn theo con trỏ, vẫn đủ 26 cảm xúc.",
            " and the head turns round as a mochi, the eyes take up nearly half the face, the nose disappears and two pink dots bloom on the cheeks. Add a tiny body about half a head tall and you get a little figurine for the shelf. It still follows your cursor and has all 26 moods.",
          )}
        </Lead>
        <HeroLinks primary={[t("Xem cả kệ", "See the whole shelf"), "#cast"]} secondary={[t("Ba nét vẽ", "Three lines"), "#trio"]} />
      </div>
      <ScaleBox
        w={600}
        h={372}
        role="img"
        aria-label={t("Kệ gỗ hai tầng xếp mười một bé chibi toàn thân", "A two-tier wooden shelf with eleven full-body chibi figures")}
        className="flex-[1_1_600px] max-sm:mt-6"
      >
        <Plank top={160} />
        <Plank top={352} />
        {SHELF.map((f, i) => (
          <img
            key={i}
            className="pk-lift absolute"
            src={f.img}
            alt=""
            style={{ left: f.left, top: f.top, width: 98, height: Math.round(98 * FIG), animation: `pk-breathe ${f.dur.toFixed(2)}s ${f.delay.toFixed(2)}s ease-in-out infinite` }}
          />
        ))}
        <Bubble style={{ left: 330, top: -30 }}>{t("Chọn tớ đi, chọn tớ!", "Pick me, pick me!")}</Bubble>
      </ScaleBox>
    </Section>
  );

  const stats: [string, string][] = [
    [t(`${CAST.length} bé chibi tự sáng tác`, `${CAST.length} original chibis`), "var(--w-acc)"],
    [t("Toàn thân, đầu to hơn thân", "Full body, head bigger than body"), "var(--w-sun)"],
    [t("4 dáng đứng", "4 poses"), "#6fc3df"],
    [t("Tai thỏ, tai gấu, sừng rồng", "Bunny, bear and dragon bits"), "#ffb3c1"],
    [t("26 cảm xúc", "26 moods"), "#b5e48c"],
  ];

  // Một người, ba nét vẽ.
  const arrow = (
    <svg aria-hidden="true" width="22" height="16" viewBox="0 0 34 18" fill="none" stroke="var(--w-acc)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="flex-none">
      <path d="M3 9h26" />
      <path d="M23 3l6 6-6 6" />
    </svg>
  );
  const arts = [
    { id: "winkuri", label: "Winkuri", size: 74 },
    { id: "anime", label: "Anime", size: 84 },
    { id: "chibi", label: "Chibi", size: 98 },
  ] as const;
  const trio = (
    <Section id="trio" className="pt-[72px]">
      <div className={`${PANEL} px-5 pt-7 pb-7 sm:px-9 sm:pt-8 sm:pb-[30px]`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[600px]">
            <H2>{t("Một người, ba nét vẽ", "One person, three lines")}</H2>
            <p className="mt-2.5 mb-0 text-[15.5px] leading-[1.6] font-semibold text-ink2">
              {t(
                "Cùng tên, cùng màu tóc, cùng tính nết. Nét Winkuri tròn hiền, nét anime thanh và sắc, nét chibi thì tròn xoe và bé lại.",
                "Same name, same hair, same temper. The Winkuri line is round and gentle, the anime line is slim and sharp, and the chibi line goes round and tiny.",
              )}
            </p>
          </div>
          <CodeBox>
            <Kw>&lt;Face</Kw> name=<Str>Mochi</Str> art=<Str>chibi</Str> acc={"{["}
            <Str>bunnyears</Str>
            {"]}"} <Kw>/&gt;</Kw>
          </CodeBox>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {TRIO.map((r) => (
            <div key={r.name} className="flex min-w-0 flex-[1_1_340px] flex-col items-center gap-2 rounded-3xl bg-bg2 px-2.5 pt-[18px] pb-4">
              <div className="flex items-center gap-1 max-sm:scale-[.85]">
                {arts.map((a, i) => (
                  <div key={a.id} className="contents">
                    {i > 0 && arrow}
                    <figure className="m-0 flex flex-col items-center gap-1">
                      <img loading="lazy" decoding="async"
                        className="pk-lift"
                        src={r[a.id]}
                        alt={`${r.name}, ${t(`nét ${a.label}`, `${a.label} line`)}`}
                        style={{ width: a.size, height: a.size }}
                      />
                      <figcaption className="font-mono text-[11.5px] leading-[normal] font-medium text-ink2">{a.id}</figcaption>
                    </figure>
                  </div>
                ))}
              </div>
              <p className="m-0 font-display text-base leading-[normal] font-extrabold text-ink">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );

  // Tỉ lệ chibi: hình to có thước đo, chú thích bên cạnh.
  const FW = 250, FH = FW * FIG, HD = (FH * 184) / 292;
  const facts = [
    ["var(--w-acc)", t("Đầu to gần gấp đôi thân", "Head nearly twice the body"), t("Cả người cao chưa tới hai cái đầu. Đầu to là nơi giữ hết cảm xúc.", "The whole figure is under two heads tall. The big head is where all the feeling lives.")],
    ["var(--w-sun)", t("Mắt chiếm nửa mặt", "Eyes fill half the face"), t("Mắt đặt thấp, cách xa nhau, tròng lớn với đốm sáng to.", "Eyes sit low and wide apart, with large irises and big highlights.")],
    ["#ffb3c1", t("Không mũi, má hồng tròn", "No nose, round pink cheeks"), t("Bỏ mũi đi cho mặt gọn. Hai đốm má hồng có một chấm sáng nhỏ.", "The nose goes away for a cleaner face. Two pink cheek dots each get a tiny shine.")],
    ["#6fc3df", t("Tay chân ngắn, tròn", "Short, round limbs"), t("Tay như hai que kem, chân như hai viên kẹo, giày to hơn chân một chút.", "Arms like popsicles, legs like gumdrops, shoes a little wider than the legs.")],
  ];
  const ratio = (
    <Section className="pt-[84px]">
      <H2 sub={t("bốn quy tắc làm nên một bé chibi", "four rules that make a chibi")}>{t("Tỉ lệ chibi", "Chibi proportions")}</H2>
      <div className={`${PANEL} mt-6 flex flex-wrap items-center gap-12 px-5 py-[34px] sm:px-10`}>
        {/* Khung 344px: 64px lề trái cho chữ "Đầu"/"Thân" và hình rộng 280px. */}
        <ScaleBox w={344} h={Math.round(FH)} className="flex-none">
          <div className="absolute top-0 left-16 h-full w-[280px]">
            <div aria-hidden="true" className="absolute top-0 left-0 w-[26px]" style={{ height: Math.round(FH) }}>
              <div className="absolute top-1.5 left-3 w-[3px] rounded-[2px] bg-brand" style={{ height: Math.round(HD - 12) }} />
              <div className="absolute left-3 w-[3px] rounded-[2px] bg-sun" style={{ top: Math.round(HD + 6), height: Math.round(FH - HD - 18) }} />
            </div>
            <span className="absolute -left-16 font-display text-sm leading-[normal] font-extrabold text-brand-text" style={{ top: Math.round(HD / 2 - 10) }}>
              {t("Đầu", "Head")}
            </span>
            <span className="absolute -left-16 font-display text-sm leading-[normal] font-extrabold text-ink" style={{ top: Math.round(HD + (FH - HD) / 2 - 14) }}>
              {t("Thân", "Body")}
            </span>
            <img loading="lazy" decoding="async" src={IMG["b-c01"]} alt={t("Mochi toàn thân, đầu to hơn thân", "Mochi, full body, head bigger than the body")} className="absolute top-0 left-[30px]" style={{ width: FW, height: Math.round(FH) }} />
          </div>
        </ScaleBox>
        <div className="grid min-w-0 flex-[1_1_380px] gap-[22px]">
          {facts.map(([c, title, text]) => (
            <div key={title} className="flex items-start gap-3.5">
              <span aria-hidden="true" className="mt-1.5 size-3 flex-none rounded-full" style={{ background: c }} />
              <div>
                <p className="m-0 font-display text-[18px] leading-[normal] font-extrabold text-ink">{title}</p>
                <p className="mt-1 mb-0 text-[14.5px] leading-[1.6] font-semibold text-ink2">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );

  // Bốn dáng.
  const poses = (
    <Section className="pt-[84px]">
      <H2 sub={t("cùng một bé, đổi tay là đổi tâm trạng", "one chibi, new arms, new mood")}>{t("Bốn dáng đứng", "Four poses")}</H2>
      <div className="mt-6 grid grid-cols-2 gap-3.5 md:grid-cols-4">
        {POSES.map((p) => (
          <figure key={p.id} className="m-0 flex min-w-0 flex-col items-center gap-1.5 rounded-3xl bg-bg2 px-2 pt-[18px] pb-3.5">
            <img loading="lazy" decoding="async" className="pk-lift h-auto w-full max-w-[150px]" src={p.img} alt={`Mochi, ${tt(p.label).toLowerCase()}`} style={{ aspectRatio: "224 / 292" }} />
            <figcaption className="font-display text-base leading-[normal] font-extrabold text-ink">{tt(p.label)}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );

  // Cả kệ, lọc theo chủ đề.
  const counts = Object.fromEntries(THEMES.map((x) => [x.id, CAST.filter((c) => c.t === x.id).length]));
  const cast = (
    <CastGrid
      className="pt-[84px]"
      title={t("Cả kệ", "The whole shelf")}
      sub={t("mười tám bé, chọn chủ đề để lọc", "eighteen chibis, filter by theme")}
      groupLabel={t("Lọc theo chủ đề", "Filter by theme")}
      chips={[{ id: "all", label: t("Tất cả", "Everyone"), n: String(CAST.length) }, ...THEMES.map((x) => ({ id: x.id, label: thL[x.id], n: String(counts[x.id]) }))]}
      img={{ w: 120, h: Math.round(120 * FIG), mt: 8 }}
      cards={CAST.map((c) => ({
        id: c.id,
        group: c.t,
        badge: thL[c.t],
        img: c.img,
        name: tt(c.name),
        alt: `${tt(c.name)}, ${tt(c.role).toLowerCase()}, ${tt(c.mood).toLowerCase()}`,
        lines: [
          { text: tt(c.role), tone: "accent" as const },
          { text: tt(c.desc), tone: "muted" as const },
        ],
      }))}
    />
  );

  const faces = (
    <Section className="pt-[84px]">
      <H2>{t("Mười tám nét mặt của Mochi", "Eighteen faces of Mochi")}</H2>
      <div className={`${PANEL} mt-6 px-4 pt-[26px] pb-6 sm:px-7`}>
        <ExprGrid items={EXPR.map((e) => ({ id: e.id, img: e.img, label: tt(e.mood), alt: `Mochi, ${tt(e.mood).toLowerCase()}` }))} />
      </div>
    </Section>
  );

  const care = (
    <CareSection
      title={t("Vẽ chibi cho dễ thương đúng cách", "Drawing chibis with care")}
      rules={[
        {
          img: IMG["b-c15"],
          title: t("Tự sáng tác, không sao chép", "Original, never copied"),
          text: t("Các bé chibi ở đây đều mới, chỉ dựa trên những kiểu quen thuộc như thỏ bông, phù thủy nhí, rồng con. Không vẽ lại nhân vật có sẵn.", "Every chibi here is new, built on familiar types like a bunny plush, a little witch or a baby dragon. No existing characters are redrawn."),
        },
        {
          img: IMG["b-c14"],
          title: t("Bé nào cũng có màu da riêng", "Every skin tone, even tiny"),
          text: t("Thu nhỏ không có nghĩa là làm sáng da. Chibi dùng chung bảng màu da với cả Winkuri.", "Shrinking a face never means lightening it. Chibis share Winkuri's full skin palette."),
        },
        {
          img: IMG["b-c08"],
          title: t("Phẳng và êm", "Flat and soft"),
          text: t("Không bóng, không 3D. Bóng đổ chỉ là một vệt mờ dưới chân.", "No gloss, no 3D. The only shadow is a soft smudge under the feet."),
        },
      ].map((r) => ({ ...r, w: 64, h: Math.round(64 * FIG) }))}
    />
  );

  return (
    <div className="overflow-x-clip">
      {hero}
      <Stats items={stats} />
      {trio}
      {ratio}
      {poses}
      {cast}
      {faces}
      {care}
    </div>
  );
}
