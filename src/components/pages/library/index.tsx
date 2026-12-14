import { makeT, type Lang } from "@/i18n";
import { face } from "@/lib/faces";
import { ITEMS, SETS } from "./data";
import { LibraryView, type Card, type SetView } from "./library-view";

// Nhóm nét vẽ theo đúng thứ tự viên lọc trên bảng.
const GROUPS: [string, string][] = [
  ["all", "Tất cả"], ["winkuri", "Winkuri"], ["people", "Mọi người"], ["anime", "Anime"], ["chibi", "Chibi"], ["styles", "Phong cách"],
];

// Cụm sticker ở hero: [ảnh, trái, trên, cỡ, nghiêng, chu kỳ] trên khung 540×440.
const STICKERS: [string, number, number, number, number, number][] = [
  ["e016a2b750b9527c8f7c5a3042aa76cd", 30, 40, 150, -8, 6.2], ["44475f70908f18475b9aa3727ae343b4", 190, 0, 136, 6, 5.4],
  ["dd539583160a8713131028fe19a290f1", 340, 60, 150, -4, 6.8], ["0c0ff07fc3e4353cf792b55933071690", 100, 190, 132, 8, 5.8],
  ["9cc42b9aab4eac43173676d2c959426e", 262, 196, 124, -10, 6.4], ["86e3c6a02d41cb76d3308e7e5a3e10ac", 410, 220, 120, 10, 5.2],
  ["5d80a9b3bdd4e2b1180d9e07f7c773ec", 0, 300, 112, 4, 7.0], ["4b073fcd4d03e695a8b77795d63f6678", 210, 330, 108, -6, 6.0],
];

export function LibraryPage({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const glabel = Object.fromEntries(GROUPS.map(([g, l]) => [g, t(l)]));
  const counts: Record<string, number> = { all: ITEMS.length };
  for (const d of ITEMS) counts[d.g] = (counts[d.g] ?? 0) + 1;

  // Dịch sẵn ở máy chủ để từ điển không phải gửi xuống trình duyệt.
  const cards: Card[] = ITEMS.map((d) => ({
    k: d.k, src: d.src, g: d.g, name: t(d.name), sub: d.sub.map((s) => t(s)), code: d.code, ex: d.ex,
    quirk: d.quirk && t(d.quirk), bars: d.bars?.map(([b, v]) => [t(b), v] as [string, number]),
  }));
  const sets: SetView[] = SETS.map((s) => ({
    id: s.id, name: t(s.name), tag: t(s.tag),
    faces: s.faces.map((f) => ({ src: f.src, label: t(f.label), alt: t(`${s.name}, ${f.label.toLowerCase()}`) })),
  }));

  const L = {
    badge: t("Thư viện · cập nhật tháng 12"),
    h1a: t(`${ITEMS.length} gương mặt,`), h1b: t("gọi tên là có."),
    lead: t("Mỗi gương mặt là một bộ tham số, không phải ảnh vẽ sẵn. Lọc theo nét vẽ, tìm theo tên, bấm vào một bạn để lấy đoạn mã hoặc tải SVG."),
    search: t("Tìm theo tên"), placeholder: t("Tìm theo tên: Mochi, Hikari, bánh bao…"), filter: t("Lọc theo nét vẽ"),
    empty: t("Chưa thấy ai tên “{{q}}”"), emptySub: t("Nhưng gõ tên nào Winkuri cũng vẽ được: thư viện chỉ là một phần nhỏ."),
    more: t("Xem thêm {{moreN}} gương mặt"), details: t("Chi tiết gương mặt"), inCode: t("Dùng trong mã"),
    copyCode: t("Sao chép đoạn mã"), copyLink: t("Sao chép liên kết ảnh"), hasSet: t("Có bộ {{sel.setN}} biểu cảm"),
    hint1: t("Đổi nét mặt bằng"), hint2: t(", ví dụ"), hint3: t(". Mắt vẫn nhìn theo con trỏ."),
    setsEyebrow: t("Bộ biểu cảm"), setsTitle: t("Một gương mặt, cả bộ cảm xúc"),
    setsLead: t("Mỗi bộ là cùng một nhân vật qua mọi nét mặt, sẵn để làm sticker, avatar trạng thái hay phản hồi trong ứng dụng."),
    zip: t("Tải bộ {{setName}} (ZIP)"), pickSet: t("Chọn bộ biểu cảm"),
  };

  return (
    <LibraryView
      L={L}
      items={cards}
      sets={sets}
      groups={GROUPS.map(([g]) => ({ g, label: glabel[g], n: counts[g] ?? 0 }))}
      stickers={STICKERS.map(([b, x, y, w, r, d]) => ({ src: face(b), x, y, w, r, d }))}
      empty={face("ef763a0f0d15390552f7d7655ee7059d")}
    />
  );
}
