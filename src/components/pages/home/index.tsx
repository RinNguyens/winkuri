import { href, makeT, type Lang } from "@/i18n";
import * as D from "./data";
import { Hero } from "./hero";
import { Reactions } from "./reactions";
import "./styles.css";

/** Trang chủ: đống mặt rơi trong hero, "Một chuyện, năm tính nết", rồi 26 nét mặt của Thảo Vy (đúng thứ tự Main.dc.html). */
export function HomePage({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const exprs = D.exprs(t);
  return (
    <div className="bg-background text-ink">
      <Hero
        svg={D.HERO_SVG}
        init={D.init(t)}
        pool={D.pool(t)}
        hello={D.hello(t)}
        says={D.says(t)}
        chat={D.chat(t)}
        L={{
          badge: t("Mới: 26 biểu cảm, 10 loài, chế độ gương", "New: 26 expressions, 10 species, mirror mode"),
          badgeHref: href(lang, "library"),
          badgeSrc: D.NEW_BADGE_SRC,
          line1: t("Mỗi cái tên một gương mặt.", "Every name gets a face."),
          every: t("Mỗi", "Every"),
          temper: t("một tính nết.", "has a temper."),
          faceName: "Kiều Anh",
          faceSwap: t("Bấm để gặp bạn khác", "Click to meet someone else"),
          heading: t("Mỗi cái tên một gương mặt. Mỗi gương mặt một tính nết.", "Every name gets a face. Every face has a temper."),
          meet: t("Giờ là {n}", "Now meet {n}"),
          lede: t(
            "Khuôn mặt SVG sống cho người và thú. Chúng nhìn theo con trỏ, đỏ mặt khi được vuốt, dỗi khi bị chọc, và ngủ gật khi bạn bỏ đi.",
            "Living SVG faces for people and animals. They follow your cursor, blush when petted, sulk when poked, and nod off when you walk away.",
          ),
          docs: t("Tài liệu", "Docs"),
          docsHref: href(lang, "docs"),
          copy: t("Sao chép lệnh cài đặt", "Copy install command"),
          hint: t("Bấm vào bất kỳ đâu, bạn mới rơi ra ngẫu nhiên", "Click anywhere and a random friend drops in"),
          count: t("{n} mặt", "{n} faces"),
          more: t("Thả thêm", "Drop more"),
          shuffle: t("Xáo mặt", "Shuffle faces"),
          redrop: t("Thả lại", "Drop again"),
          poke: t("Chọc", "Poke"),
        }}
      />
      <Reactions
        evs={D.evs(t)}
        L={{
          eyebrow: t("Cả nhóm phản ứng", "The gang reacts"),
          title: t("Một chuyện, năm tính nết", "One thing happens, five tempers"),
          lede: t(
            "Cùng một tin nhắn, mỗi nhân vật phản ứng theo nết của mình, ở đủ mọi nét vẽ: Winkuri người, Winkuri thú, anime, chibi và một bạn ở bộ Phong cách, mỗi tình huống một bộ khác. Chọn một tình huống, hoặc cứ để cả nhóm tự diễn.",
            "Same message, and each character reacts in their own way, across every art style: Winkuri human, Winkuri animal, anime, chibi, and a friend from the style packs, a different pack each time. Pick a situation, or just let the gang act it out.",
          ),
          group: t("Chọn tình huống", "Pick a situation"),
          random: t("Ngẫu nhiên", "Random"),
          justNow: t("vừa xong", "just now"),
          foot: t("Cả nhóm tự đổi tình huống mỗi vài giây, cho tới khi bạn chọn một cái.", "The gang moves to a new situation every few seconds until you pick one."),
          chars: [
            { name: "Thảo Vy", tag: t("Winkuri · người", "Winkuri · human") },
            { name: t("Mèo Mochi", "Mochi the cat"), tag: t("Winkuri · mèo", "Winkuri · cat") },
            { name: "Hikari", tag: "Anime" },
            { name: t("Bé Mochi", "Little Mochi"), tag: t("Chibi · thỏ bông", "Chibi · plush bunny") },
            // Ô thứ năm lấy tên và chú thích từ từng tình huống (data.ts), dòng này chỉ để dự phòng.
            { name: t("Phong cách", "Styles"), tag: t("Phong cách", "Styles") },
          ],
        }}
      />

      {/* Một cái tên, 26 nét mặt: Thảo Vy lật lần lượt, mỗi nét 1,1 giây. */}
      <section className="bg-background">
        <div className="mx-auto flex max-w-[1236px] flex-wrap items-center gap-12 px-5 pt-[clamp(64px,8vw,100px)] pb-[clamp(64px,8vw,110px)] sm:px-7">
          <div className="flex max-w-[380px] flex-[1_1_320px] flex-col items-center gap-3 text-center max-sm:mx-auto">
            <div role="img" aria-label={t("Thảo Vy lần lượt thể hiện 26 biểu cảm", "Thảo Vy cycling through 26 expressions")} className="hm-flips relative size-[min(250px,70vw)]">
              {exprs.map((e, i) => (
                <img loading="lazy" decoding="async" key={i} src={e.src} alt="" className="hm-flip size-full" style={{ animationDelay: `${(i * 1.1).toFixed(1)}s` }} />
              ))}
            </div>
            <p className="hm-flips relative m-0 h-10 w-[200px] font-display text-[26px] leading-10 font-extrabold text-ink">
              {exprs.map((e, i) => (
                <span key={i} className="hm-flip" style={{ animationDelay: `${(i * 1.1).toFixed(1)}s` }}>{e.label}</span>
              ))}
            </p>
            <p className="m-0 text-sm font-semibold text-ink2">{t("Thảo Vy · người · 1 trong 26", "Thảo Vy · human · 1 of 26")}</p>
          </div>
          <div className="min-w-0 flex-[999_1_560px]">
            <span className="text-[13px] font-extrabold text-brand-text">{t("Biểu cảm", "Expressions")}</span>
            <h2 className="mt-2.5 mb-0 font-display text-[clamp(34px,5vw,52px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-ink">{t("Một cái tên, 26 nét mặt", "One name, 26 faces")}</h2>
            <p className="mt-3.5 mb-0 max-w-[560px] text-[17px] leading-[1.6] font-semibold text-ink2">
              {t(
                "Mỗi nét mặt là một bộ 33 tham số: mí mắt, góc mày, khoé miệng, má hồng, tai. Trộn hai cái theo tỉ lệ là ra nét mặt mới.",
                "Each expression is a set of 33 parameters: eyelids, brow angle, mouth corners, blush, ears. Blend two at any ratio and you get a new one.",
              )}
            </p>
            <div className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(72px,1fr))] gap-x-1.5 gap-y-[18px]">
              {exprs.map((e, i) => (
                <figure key={i} className="m-0 flex flex-col items-center gap-1">
                  <img loading="lazy" decoding="async" className="pk-lift size-16" src={e.src} alt={`Thảo Vy, ${e.label.toLowerCase()}`} />
                  <figcaption className="text-center text-[11.5px] font-bold text-ink2">{e.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
