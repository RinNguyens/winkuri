// Nội dung trang Premium, lấy đúng theo artboard "Premium" trên canvas.
// Giá và quyền lợi là số tạm, chưa chốt: đổi ở PRICES là cả trang đổi theo.
import { face } from "@/lib/faces";
import { GITHUB } from "@/lib/links";
import type { Pair } from "../people/shared/ui";

export type Currency = "VND" | "USD";

/** Giá tạm: gói 1 năm và gói trọn đời, theo từng đơn vị tiền. */
export const PRICES: Record<Currency, { year: number; life: number }> = {
  VND: { year: 490_000, life: 1_290_000 },
  USD: { year: 19, life: 49 },
};

/** Trang thanh toán của từng gói. Còn null thì chưa mở bán: nút mua hiện "Sắp mở bán" thay vì một nút không làm gì. */
export const CHECKOUT: Record<"year" | "life", string | null> = { year: null, life: null };
export const ON_SALE = CHECKOUT.year !== null || CHECKOUT.life !== null;

/** Chính sách trong FAQ đã chốt chưa. Còn false thì trang ghi rõ đó là dự kiến. */
export const POLICY_FINAL = false;

/** Nơi theo dõi ngày mở bán khi chưa có thanh toán. */
export const FOLLOW_URL = GITHUB;

export const IMG = {
  hero: face("/_blob/90e14b3cdfc7ad07c99a7bb6d4e8444c"),
  year: face("/_blob/5ddf47e5de2d4725237c663caeb65c4e"),
  free: face("/_blob/f0bbdbe62952dee93125bdbf1ec9964b"),
};

export const YEAR_ITEMS: Pair[] = [
  ["174 nhân vật Premium: Anime, Chibi và 9 bộ phong cách", "174 Premium characters: Anime, Chibi and 9 style packs"],
  ["Xuất PNG nền trong, GIF và MP4", "Export transparent PNG, GIF and MP4"],
  ["Mọi bộ mới ra trong 12 tháng", "Every new pack released within 12 months"],
  ["Dùng cho sản phẩm thương mại", "Commercial use in your products"],
  ["Hỗ trợ qua email", "Email support"],
];

export const LIFE_ITEMS: Pair[] = [
  ["Mọi thứ trong gói 1 năm", "Everything in 1 year"],
  ["Mọi bộ nhân vật ra sau này, không giới hạn", "Every future character pack, no limit"],
  ["Bộ Figma và Canva để kéo thả", "Figma and Canva kits to drag and drop"],
  ["Hỗ trợ ưu tiên", "Priority support"],
  ["Được bầu chọn bộ nhân vật tiếp theo", "A vote on the next character pack"],
];

export type Pack = {
  route: "anime" | "chibi" | "styles";
  title: Pair; count: Pair; desc: Pair; link: Pair; alt: Pair;
  imgs: [string, number][]; w: number; h: number;
};

export const PACKS: Pack[] = [
  {
    route: "anime", w: 104, h: 104,
    title: ["Anime", "Anime"], count: ["24 nhân vật", "24 characters"],
    desc: ["Nét thanh, mắt long lanh, tóc vẽ từng mảng. Đủ vai từ tsundere tới senpai đeo kính.", "Fine lines, sparkling eyes, hair drawn in flat locks. Every role from tsundere to the senpai in glasses."],
    link: ["Xem bộ Anime", "See Anime"], alt: ["Ba nhân vật anime: Hikari, Kana, Ren", "Three anime characters: Hikari, Kana, Ren"],
    imgs: [["53855d476e172b3928492a8508a132c5", -6], ["5d80a9b3bdd4e2b1180d9e07f7c773ec", 0], ["5ae90cf8877660a93eb5f8c73667afc8", 6]],
  },
  {
    route: "chibi", w: 98, h: 128,
    title: ["Chibi", "Chibi"], count: ["18 bé toàn thân", "18 full-body figures"],
    desc: ["Đầu tròn như mochi, mắt to gần nửa mặt, có cả tay chân để vẫy chào.", "Mochi-round heads, eyes half the face, and little arms to wave hello."],
    link: ["Xem bộ Chibi", "See Chibi"], alt: ["Ba bé chibi: Mochi, Luna, Kuma", "Three chibi figures: Mochi, Luna, Kuma"],
    imgs: [["293c94a19928d190cc321889dbe46414", -5], ["ec1bb89d542184457aed49fffaacb380", 0], ["5d14a4018ba7e3a740b9a616cb8ed59e", 5]],
  },
  {
    route: "styles", w: 100, h: 100,
    title: ["Phong cách", "Styles"], count: ["9 bộ, 132 nhân vật", "9 packs, 132 characters"],
    desc: ["Hình khối, nét vẽ tay, điểm ảnh, hoạt hình cổ, món ngon Việt, quái vật và thêm nữa.", "Shapes, hand-drawn, pixel, retro cartoon, Vietnamese food, monsters and more."],
    link: ["Xem 9 phong cách", "See 9 styles"], alt: ["Nhân vật Bơ trong ba phong cách: nở hoa, điểm ảnh, món ngon Việt", "Bơ in three styles: bloom, pixel, Vietnamese food"],
    imgs: [["e577765b9bf2cb1dbffb3ac4407a8946", -6], ["febca981c29ccced5a2fa8038a8df49a", 0], ["9a15daab1cd42499baa464800c4ee81a", 6]],
  },
];

export const FEATURES: { icon: "export" | "new" | "biz"; title: Pair; desc: Pair }[] = [
  { icon: "export", title: ["Xuất ảnh động", "Animated export"], desc: ["PNG nền trong, GIF lặp và MP4 xuất ngay trong trình duyệt, đủ cỡ cho sticker, avatar và slide.", "Transparent PNG, looping GIF and MP4, exported right in the browser at sizes for stickers, avatars and slides."] },
  { icon: "new", title: ["Bộ mới đều đặn", "New packs, regularly"], desc: ["Bộ nào ra sau ngày bạn mua cũng tự hiện trong tài khoản. Gói năm nhận trong 12 tháng, trọn đời nhận mãi.", "Any pack released after you buy shows up in your account. Yearly gets them for 12 months, lifetime gets them forever."] },
  { icon: "biz", title: ["Dùng thương mại", "Commercial use"], desc: ["Đưa vào app, website, sản phẩm bán ra hay quảng cáo, không cần ghi nguồn.", "Put them in apps, websites, products you sell or ads, with no credit line needed."] },
];

/** Một ô của bảng so sánh: có, không, hoặc một dòng chữ. */
export type Cell = "y" | "n" | Pair;
export const ROWS: [Pair, Cell, Cell, Cell][] = [
  [["10 loài, 26 biểu cảm, hành vi sống", "10 species, 26 expressions, living behaviour"], "y", "y", "y"],
  [["Chế độ gương bằng camera", "Camera mirror mode"], "y", "y", "y"],
  [["Anime · 24 nhân vật", "Anime · 24 characters"], "n", "y", "y"],
  [["Chibi · 18 bé toàn thân", "Chibi · 18 full-body figures"], "n", "y", "y"],
  [["9 bộ phong cách · 132 nhân vật", "9 style packs · 132 characters"], "n", "y", "y"],
  [["Xuất PNG, GIF, MP4", "Export PNG, GIF, MP4"], "n", "y", "y"],
  [["Bộ nhân vật mới", "New character packs"], "n", ["Trong 12 tháng", "For 12 months"], ["Mãi mãi", "Forever"]],
  [["Bộ Figma và Canva", "Figma and Canva kits"], "n", "n", "y"],
  [["Hỗ trợ", "Support"], ["Cộng đồng GitHub", "GitHub community"], ["Email", "Email"], ["Ưu tiên", "Priority"]],
  [["Thanh toán", "Billing"], ["Không mất gì", "Nothing to pay"], ["Mỗi năm", "Every year"], ["Một lần", "Once"]],
];

export const FAQ: [Pair, Pair][] = [
  [["Hết một năm mà không gia hạn thì sao?", "What happens if I don't renew after a year?"], ["Nhân vật đã đưa vào sản phẩm vẫn dùng tiếp, ảnh đã xuất vẫn là của bạn. Bạn chỉ không xuất thêm và không nhận bộ mới cho tới khi gia hạn.", "Characters already in your product keep working and your exports stay yours. You just can't export more or get new packs until you renew."]],
  [["Đang dùng gói năm, lên trọn đời được không?", "Can I move from yearly to lifetime?"], ["Được. Số tiền gói năm bạn trả trong 12 tháng gần nhất được trừ thẳng vào giá trọn đời.", "Yes. Whatever you paid for yearly in the last 12 months comes straight off the lifetime price."]],
  [["“Trọn đời” là trọn đời của ai?", "Whose lifetime is it?"], ["Của Winkuri. Còn phát hành bộ mới ngày nào thì bạn còn nhận ngày đó, không trả thêm đồng nào.", "Winkuri's. For as long as new packs come out, you get them, without paying again."]],
  [["Dùng cho khách hàng hoặc công ty được không?", "Can I use it for clients or at work?"], ["Được, một giấy phép cho một người làm. Cần cho cả nhóm thì nhắn bọn mình để lấy giá nhóm.", "Yes, one licence per person doing the work. Need it for a team? Message us for team pricing."]],
  [["Mua rồi thấy không hợp thì sao?", "What if it isn't right for me?"], ["Trong 14 ngày đầu, bạn được hoàn tiền đủ, không cần giải thích.", "Within the first 14 days you get a full refund, no questions asked."]],
  [["Bản miễn phí có bị bớt đi không?", "Does the free version lose anything?"], ["Không. Phần lõi vẫn là mã nguồn mở MIT, vẫn được cập nhật như trước.", "No. The core stays open source under MIT and keeps getting updates."]],
];

/** Chín bé chibi đứng trên kệ ở dải cuối trang. */
export const LINEUP: [string, number][] = [
  ["92b4b4a3db2d0d750f1ba517fdbbc67b", -4], ["b01a2eb346f99671d30f8f762153fa11", 3], ["b9eac6a3e673af3646e9572a919a39e4", -2],
  ["b6745ea1462c912a7aa8aa30d796d61a", 2], ["10090a67a340feef8e618eb5949c15d7", -3], ["b1fc4a13fe7b93b158f8083cc2930ebf", 4],
  ["f88f4fc730c8c797049c9a5bdfc66d8b", -2], ["86fbab211b35fbf2df9478211c275887", 3], ["101de75c8d7c109cd44fbb4dd3798be7", -4],
];
