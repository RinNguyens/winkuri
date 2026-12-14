import { makeT, type Lang } from "@/i18n";
import { HERO, NAMES, NOTE_FACE, PACKS } from "./data";
import { StylesView, type PackView } from "./styles-view";

export function StylesPage({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const total = PACKS.reduce((a, p) => a + p.faces.length, 0);

  // Dịch sẵn ở máy chủ; trình duyệt chỉ nhận chữ đã dịch.
  const packs: PackView[] = PACKS.map((p) => ({
    id: p.id, name: t(p.name), vibe: t(p.vibe), fit: t(p.fit), rim: p.rim, dots: p.dots, cover: p.cover, use: p.use,
    faces: p.faces.map((f) => ({ src: f.src, kind: t(f.kind), ex: t(f.ex), alt: t(`${f.kind}, ${f.ex.toLowerCase()}`) })),
  }));
  const hero = HERO.map((row, ni) => row.map((src, si) => ({ src, alt: t(`${NAMES[ni]}, ${PACKS[si].name.toLowerCase()}`) })));

  const L = {
    eyebrow: t(`Phong cách · ${PACKS.length} bộ · ${total} nhân vật`),
    h1a: t("Một cái tên,"), h1b: t("chín cách vẽ."),
    lead: t(`Cùng một hạt giống tên, Winkuri vẽ ra ${total} nhân vật trong chín phong cách. Đổi phong cách bằng một thuộc tính, mặt vẫn nhận ra là cùng một người.`),
    pickStyle: t("Chọn phong cách"), pickName: t("Chọn tên"),
    cmpEyebrow: t("So sánh"), cmpTitle: t("Cùng tên, khác nét"),
    cmpLead: t("Đọc theo hàng để thấy một người qua chín phong cách. Màu tóc, nước da và tính nết đi theo cái tên, không đi theo nét vẽ."),
    exEyebrow: t("Bộ sưu tập"), exTitle: t("Xem từng bộ"), pickPack: t("Chọn bộ phong cách"),
    count: t("Số mặt"), fit: t("Hợp với"), palette: t("Bảng màu"), download: t("Tải bộ (SVG)"),
    useEyebrow: t("Chọn nhanh"), useTitle: t("Bạn đang làm gì?"), useLead: t("Chọn sản phẩm của bạn, Winkuri gợi ý bộ phong cách hợp nhất."),
    noteTitle: t("Mượn tinh thần, không mượn nhân vật"),
    note: t("Hoạt hình cổ lấy cảm hứng từ cách vẽ chung của phim hoạt hình thập niên 1930, Điểm ảnh từ game 8-bit, Món ngon Việt từ phong cách kawaii. Mọi nhân vật đều vẽ mới, không chép lại nhân vật có bản quyền nào."),
  };

  return <StylesView L={L} names={NAMES} hero={hero} packs={packs} note={NOTE_FACE} />;
}
