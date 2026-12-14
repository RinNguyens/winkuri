import { makeT, type Lang } from "@/i18n";
import { CAST, EXPR, GROUPS, IMG, PAIRS } from "./data";
import { CastGrid } from "../people/shared/cast-grid";
import { ScaleBox } from "../people/shared/scale-box";
import { Bubble, CareSection, CodeBox, Eyebrow, ExprGrid, H1, H2, HeroLinks, Kw, Lead, PANEL, Section, Stats, Str, type Pair } from "../people/shared/ui";
import "./styles.css";

/** Một ô truyện: viền mực 3px (bảng dùng content-box nên cộng thêm 6px vào khung). */
function Panel({ x, y, w, h, className, children }: { x: number; y: number; w: number; h: number; className: string; children: React.ReactNode }) {
  return (
    <div className={`absolute overflow-hidden rounded-md border-[3px] border-ink ${className}`} style={{ left: x, top: y, width: w + 6, height: h + 6 }}>
      {children}
    </div>
  );
}
function Face({ src, x, y, s, n, alt = "" }: { src: string; x: number; y: number; s: number; n: number; alt?: string }) {
  return (
    <img
      className="pk-lift absolute"
      src={src}
      alt={alt}
      style={{ left: x, top: y, width: s, height: s, animation: `pk-breathe ${(3.2 + (n % 4) * 0.4).toFixed(1)}s ${(n * 0.2).toFixed(2)}s ease-in-out infinite` }}
    />
  );
}

/** Ký hiệu cảm xúc nhỏ (gân giận, giọt mồ hôi…). */
function Mark({ d, fill = "none", col = "#e8364b" }: { d: string; fill?: string; col?: string }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="-10 -10 20 20" fill={fill} stroke={col} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export function AnimePage({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const tt = (p: Pair) => t(p[0], p[1]);
  const grpL = Object.fromEntries(GROUPS.map((g) => [g.id, tt(g.label)]));

  // Khung truyện: ô lớn có vạch tốc độ, các ô nhỏ có lưới chấm.
  const hero = (
    <Section className="flex flex-wrap items-center gap-11 pt-10">
      <div className="min-w-0 max-w-[500px] flex-[1_1_400px]">
        <Eyebrow>{t("Mới · nét vẽ anime", "New · anime art")}</Eyebrow>
        <H1>
          {t("Mắt to,", "Big eyes,")}
          <br />
          {t("tim to hơn.", "bigger feelings.")}
        </H1>
        <Lead>
          {t("Thêm một dòng ", "Add one ")}
          <code>art=&quot;anime&quot;</code>
          {t(
            " là gương mặt đổi nét: mắt to hai tầng màu, mi dày hất đuôi, cằm thon, tóc chia lọn nhọn. Vẫn nhìn theo con trỏ, vẫn đủ 26 cảm xúc, và vẫn phẳng như mọi nhân vật Winkuri.",
            " and the face changes its line: big two-tone eyes, thick winged lashes, a softer chin and pointed locks of hair. It still follows your cursor, still has all 26 moods, and stays as flat as every other Winkuri face.",
          )}
        </Lead>
        <HeroLinks primary={[t("Gặp cả dàn", "Meet the cast"), "#cast"]} secondary={[t("So hai nét vẽ", "Compare the two lines"), "#vs"]} />
      </div>
      <ScaleBox
        w={600}
        h={352}
        role="img"
        aria-label={t("Trang truyện bốn khung với các nhân vật anime của Winkuri", "A four-panel comic page with Winkuri's anime characters")}
        className="flex-[1_1_600px] max-sm:mt-6"
      >
        <Panel x={0} y={0} w={330} h={352} className="an-speed">
          <Face src={IMG.a02} x={22} y={40} s={290} n={0} alt={t("Ren, cậu chàng tóc dựng đang cười lớn", "Ren, the spiky-haired hero, laughing")} />
          <span className="absolute top-3 left-4 -rotate-8 font-display text-[30px] leading-[normal] font-extrabold tracking-[-0.02em] text-brand-text">{t("XOẸT!", "WHOOSH!")}</span>
        </Panel>
        <Panel x={342} y={0} w={258} h={170} className="an-tone">
          <Face src={IMG.a01} x={8} y={6} s={160} n={1} />
          <Face src={IMG.a09} x={116} y={22} s={140} n={2} />
        </Panel>
        <Panel x={342} y={182} w={124} h={170} className="an-tone">
          <Face src={IMG.a03} x={-8} y={22} s={140} n={3} />
        </Panel>
        <Panel x={476} y={182} w={124} h={170} className="bg-surf">
          <Face src={IMG.a08} x={-8} y={22} s={140} n={4} />
          <span className="absolute top-2 right-2.5 font-display text-[18px] leading-[normal] font-black text-ink2">{t("meo~", "mew~")}</span>
        </Panel>
        <Bubble style={{ left: 196, top: -30 }}>{t("Nhìn bên này nè!", "Over here, look!")}</Bubble>
      </ScaleBox>
    </Section>
  );

  const stats: [string, string][] = [
    [t(`${CAST.length} nhân vật tự sáng tác`, `${CAST.length} original characters`), "var(--w-acc)"],
    [t("26 cảm xúc", "26 moods"), "var(--w-sun)"],
    [t("Tai mèo, tai cáo", "Cat and fox ears"), "#ffb3c1"],
    [t("Ahoge, nơ, răng nanh", "Ahoge, bows, fangs"), "#6fc3df"],
    [t("Một tham số: art", "One setting: art"), "#b5e48c"],
  ];

  // Hai nét vẽ trên cùng một người.
  const vs = (
    <Section id="vs" className="pt-[72px]">
      <div className={`${PANEL} px-5 pt-7 pb-7 sm:px-9 sm:pt-8 sm:pb-[30px]`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[600px]">
            <H2>{t("Cùng một người, hai nét vẽ", "Same person, two lines")}</H2>
            <p className="mt-2.5 mb-0 text-[15.5px] leading-[1.6] font-semibold text-ink2">
              {t(
                "Bên trái là nét Winkuri tròn quen thuộc, bên phải là nét anime. Tên, màu tóc, màu mắt và tính nết giữ nguyên, chỉ cách vẽ là khác.",
                "On the left, the round Winkuri line you know. On the right, the anime line. Name, hair, eye colour and temper stay the same; only the drawing changes.",
              )}
            </p>
          </div>
          <CodeBox>
            <Kw>&lt;Face</Kw> name=<Str>Ren</Str> hair=<Str>spiky</Str> art=<Str>anime</Str> <Kw>/&gt;</Kw>
          </CodeBox>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {PAIRS.map((p) => (
            <figure key={p.name} className="m-0 flex flex-col items-center gap-1.5 rounded-[22px] bg-bg2 px-2 pt-3.5 pb-3">
              <div className="flex items-center gap-0.5">
                <img loading="lazy" decoding="async" src={p.flat} alt={`${p.name}, ${t("nét Winkuri", "Winkuri line")}`} className="size-[84px] sm:size-[104px]" />
                <svg aria-hidden="true" width="40" height="18" viewBox="0 0 34 18" fill="none" stroke="var(--w-acc)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="flex-none">
                  <path d="M3 9h26" />
                  <path d="M23 3l6 6-6 6" />
                </svg>
                <img loading="lazy" decoding="async" className="pk-lift size-[104px] sm:size-32" src={p.anime} alt={`${p.name}, ${t("nét anime", "anime line")}`} />
              </div>
              <figcaption className="font-display text-[15px] leading-[normal] font-extrabold text-ink">{p.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );

  // Cả dàn, lọc theo nhóm.
  const counts = Object.fromEntries(GROUPS.map((g) => [g.id, CAST.filter((c) => c.g === g.id).length]));
  const cast = (
    <CastGrid
      className="pt-20"
      title={t("Cả dàn", "The cast")}
      sub={t("nhân vật tự sáng tác theo kiểu quen thuộc", "original characters in familiar archetypes")}
      groupLabel={t("Lọc theo nhóm", "Filter by group")}
      chips={[{ id: "all", label: t("Tất cả", "Everyone"), n: String(CAST.length) }, ...GROUPS.map((g) => ({ id: g.id, label: grpL[g.id], n: String(counts[g.id]) }))]}
      img={{ w: 112, h: 112, mt: 6 }}
      cards={CAST.map((c) => ({
        id: c.id,
        group: c.g,
        badge: grpL[c.g],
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

  // Biểu cảm của Hikari và các ký hiệu đi kèm.
  const marks: [React.ReactNode, string][] = [
    [<Mark key="v" d="M-3 -9Q-3 -3 -9 -3M3 -9Q3 -3 9 -3M-3 9Q-3 3 -9 3M3 9Q3 3 9 3" />, t("Gân giận", "Anger vein")],
    [<Mark key="s" d="M0 -8Q7 2 7 5A7 7 0 0 1 -7 5Q-7 2 0 -8Z" fill="#a9dcff" col="#5aa8de" />, t("Giọt mồ hôi", "Sweat drop")],
    [<Mark key="k" d="M0 -9Q1.5 -1.5 9 0Q1.5 1.5 0 9Q-1.5 1.5 -9 0Q-1.5 -1.5 0 -9Z" fill="#ffd23f" col="var(--w-ink)" />, t("Lấp lánh", "Sparkles")],
    [<Mark key="z" d="M-5 -6H5L-5 6H5" col="var(--w-ink2)" />, t("Ngủ gật", "Dozing")],
    [<Mark key="h" d="M0 7C-8 1 -9 -4 -6 -6.5C-3.5 -8.5 -1 -7 0 -4.5C1 -7 3.5 -8.5 6 -6.5C9 -4 8 1 0 7Z" fill="#ff4d6d" col="var(--w-ink)" />, t("Mắt tim", "Heart eyes")],
  ];
  const faces = (
    <Section className="pt-[84px]">
      <H2 sub={t("cảm xúc kiểu anime: phóng đại, rõ ràng, có ký hiệu", "anime-style moods: big, clear, with symbols")}>{t("Mười tám nét mặt của Hikari", "Eighteen faces of Hikari")}</H2>
      <div className={`${PANEL} mt-6 px-4 pt-[26px] pb-6 sm:px-7`}>
        <ExprGrid items={EXPR.map((e) => ({ id: e.id, img: e.img, label: tt(e.mood), alt: `Hikari, ${tt(e.mood).toLowerCase()}` }))} />
        <div className="mt-[22px] flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[13.5px] leading-[normal] font-extrabold text-ink2">{t("Ký hiệu đi kèm", "Symbols included")}</span>
          {marks.map(([m, label]) => (
            <span key={label} className="inline-flex h-[34px] items-center gap-2 rounded-full bg-bg2 px-3.5 text-[13px] leading-[normal] font-bold text-ink">
              {m}
              {label}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );

  // Giải phẫu nét anime: ảnh to ở giữa, chú thích hai bên, nối bằng đường dẫn.
  const S = 1.7, W = 1180, SZ = 340, TOP = 40, IX = (W - SZ) / 2;
  const items = [
    { x: 110, y: 10, side: "r", ly: 44, title: t("Ahoge", "Ahoge"), text: t("Một sợi tóc dựng, rung theo nhịp thở.", "One stray hair that bobs as she breathes.") },
    { x: 146, y: 120, side: "r", ly: 170, title: t("Tròng hai tầng", "Two-tone iris"), text: t("Trên sẫm, dưới sáng, ba đốm sáng phẳng.", "Dark on top, light below, three flat highlights.") },
    { x: 140, y: 150, side: "r", ly: 292, title: t("Má gạch chéo", "Hatched blush"), text: t("Ba vạch mảnh trên má hồng nhạt.", "Three thin strokes over a soft pink cheek.") },
    { x: 52, y: 74, side: "l", ly: 70, title: t("Tóc chia lọn", "Pointed locks"), text: t("Mỗi lọn một lưỡi cong, lọn giữa nằm trên cùng.", "Each lock is a curved blade, the middle one on top.") },
    { x: 50, y: 112, side: "l", ly: 184, title: t("Mi dày, hất đuôi", "Winged lash line"), text: t("Nét mi trên đậm, đuôi vểnh ra ngoài.", "A heavy upper lash with a flick at the corner.") },
    { x: 70, y: 172, side: "l", ly: 300, title: t("Cằm thon", "Softer chin"), text: t("Mặt thuôn dần, mũi và miệng nhỏ lại.", "The face tapers, nose and mouth get smaller.") },
  ].map((it) => {
    const px = Math.round(IX + it.x * S), py = Math.round(TOP + it.y * S);
    const ax = it.side === "l" ? IX - 48 : IX + SZ + 48;
    return { ...it, px, py, ax, path: `M${px} ${py}L${ax + (it.side === "l" ? 24 : -24)} ${it.ly + 11}L${ax} ${it.ly + 11}` };
  });
  const hikariAlt = t("Hikari, phóng to để xem từng chi tiết", "Hikari, enlarged to show each detail");
  const anatomy = (
    <Section className="pt-[84px]">
      <H2>{t("Nét anime gồm những gì", "What makes the anime line")}</H2>
      {/* Màn rộng: đúng bố cục của bảng, lớp 1180px đặt giữa khung. */}
      <div className="an-tone relative mt-6 hidden h-[420px] w-full overflow-hidden rounded-[32px] shadow-line lg:block">
        <div className="absolute top-0 left-1/2 h-[420px] w-[1180px] -translate-x-1/2">
          <img loading="lazy" decoding="async" src={IMG.a01} alt={hikariAlt} className="absolute" style={{ left: IX, top: TOP, width: SZ, height: SZ }} />
          <svg aria-hidden="true" width={W} height={420} className="absolute inset-0" fill="none" stroke="var(--w-acc)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {items.map((it) => (
              <path key={it.title} d={it.path} />
            ))}
          </svg>
          {items.map((it) => (
            <span key={it.title} aria-hidden="true" className="absolute size-3 rounded-full bg-brand shadow-[0_0_0_4px_var(--w-surf)]" style={{ left: it.px - 6, top: it.py - 6 }} />
          ))}
          {items.map((it) => (
            <div key={it.title} className="absolute w-[230px]" style={it.side === "l" ? { right: W - it.ax + 10, top: it.ly, textAlign: "right" } : { left: it.ax + 10, top: it.ly }}>
              <p className="m-0 font-display text-base leading-[normal] font-extrabold text-ink">{it.title}</p>
              <p className="mt-1 mb-0 text-[13.5px] leading-[1.5] font-semibold text-ink">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Màn hẹp: ảnh ở trên, chú thích xếp thành lưới. */}
      <div className="an-tone mt-6 rounded-[32px] px-5 pt-6 pb-7 shadow-line lg:hidden">
        <img loading="lazy" decoding="async" src={IMG.a01} alt={hikariAlt} className="mx-auto block aspect-square w-full max-w-[280px]" />
        <div className="grid-cols-1 mt-5 grid gap-4 sm:grid-cols-2">
          {[...items].sort((a, b) => a.ly - b.ly).map((it) => (
            <div key={it.title} className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 size-3 flex-none rounded-full bg-brand shadow-[0_0_0_4px_var(--w-surf)]" />
              <div>
                <p className="m-0 font-display text-base leading-[normal] font-extrabold text-ink">{it.title}</p>
                <p className="mt-1 mb-0 text-[13.5px] leading-[1.5] font-semibold text-ink">{it.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );

  const care = (
    <CareSection
      title={t("Vẽ anime cho đàng hoàng", "Drawing anime with care")}
      rules={[
        {
          img: IMG.a19,
          title: t("Tự sáng tác, không sao chép", "Original, never copied"),
          text: t("Mọi nhân vật ở đây là người mới, chỉ dựa trên kiểu nhân vật quen thuộc. Không vẽ lại nhân vật, trang phục hay tên của bộ anime nào.", "Every character here is new, built on familiar archetypes only. No characters, outfits or names are taken from any existing anime."),
        },
        {
          img: IMG.a12,
          title: t("Màu da nào cũng anime", "Anime comes in every skin tone"),
          text: t("Nét anime dùng chung bảng màu da với phần còn lại của Winkuri, không tẩy trắng ai.", "The anime line uses the same skin palette as the rest of Winkuri, and lightens no one."),
        },
        {
          img: IMG.a15,
          title: t("Phẳng như mọi nét Winkuri", "Flat like all of Winkuri"),
          text: t("Không bóng nhựa, không 3D. Đốm sáng là hình phẳng, đổ bóng là mảng màu.", "No plastic gloss, no 3D. Highlights are flat shapes and shading is solid colour."),
        },
      ].map((r) => ({ ...r, w: 76, h: 76 }))}
    />
  );

  return (
    <div className="overflow-x-clip">
      {hero}
      <Stats items={stats} />
      {vs}
      {cast}
      {faces}
      {anatomy}
      {care}
    </div>
  );
}
