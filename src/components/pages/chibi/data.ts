// Sinh tự động từ bộ sinh bảng thiết kế (S/gen). Ảnh là gương mặt SVG trong public/faces.
import { face } from "@/lib/faces";

export const IMG = {
  "b-c01": face("/_blob/293c94a19928d190cc321889dbe46414"),
  "b-c15": face("/_blob/b3b0e08527c7c89885b364607d044fe3"),
  "b-c14": face("/_blob/b1fc4a13fe7b93b158f8083cc2930ebf"),
  "b-c08": face("/_blob/86fbab211b35fbf2df9478211c275887"),
} as const;

/** Kệ đồ chơi: hai tầng tượng chibi đứng trên kệ gỗ. */
export const SHELF = [
  { img: face("/_blob/ec1bb89d542184457aed49fffaacb380"), left: 6, top: 38.25, dur: 3.00, delay: 0.00 },
  { img: face("/_blob/293c94a19928d190cc321889dbe46414"), left: 104, top: 38.25, dur: 3.35, delay: 0.18 },
  { img: face("/_blob/b9eac6a3e673af3646e9572a919a39e4"), left: 202, top: 38.25, dur: 3.70, delay: 0.36 },
  { img: face("/_blob/101de75c8d7c109cd44fbb4dd3798be7"), left: 300, top: 38.25, dur: 4.05, delay: 0.54 },
  { img: face("/_blob/b01a2eb346f99671d30f8f762153fa11"), left: 398, top: 38.25, dur: 3.00, delay: 0.72 },
  { img: face("/_blob/5d14a4018ba7e3a740b9a616cb8ed59e"), left: 496, top: 38.25, dur: 3.35, delay: 0.90 },
  { img: face("/_blob/92b4b4a3db2d0d750f1ba517fdbbc67b"), left: 54, top: 230.25, dur: 3.70, delay: 1.08 },
  { img: face("/_blob/6a00634f7dc1ff981a77d61b33b8cd69"), left: 152, top: 230.25, dur: 4.05, delay: 1.26 },
  { img: face("/_blob/b1fc4a13fe7b93b158f8083cc2930ebf"), left: 250, top: 230.25, dur: 3.00, delay: 1.44 },
  { img: face("/_blob/2eb77ff1705f5351e489dac957a74273"), left: 348, top: 230.25, dur: 3.35, delay: 1.62 },
  { img: face("/_blob/f88f4fc730c8c797049c9a5bdfc66d8b"), left: 446, top: 230.25, dur: 3.70, delay: 1.80 },
] as const;

export const THEMES = [
  { id: "pet", label: ["Thú cưng", "Critters"] },
  { id: "magic", label: ["Phép thuật", "Magic"] },
  { id: "daily", label: ["Đời thường", "Everyday"] },
] as const;

/** Một người, ba nét vẽ. */
export const TRIO = [
  { name: "Akane", winkuri: face("/_blob/3bd4de8fc4f3752292e8fe02744d19a6"), anime: face("/_blob/84ae3752ac237c6d1a63576ba3c40999"), chibi: face("/_blob/4dc23f31a21f1bb47b1cfaf15757a45d") },
  { name: "Ren", winkuri: face("/_blob/e95af09f27f7a8f0371c9bee048218a7"), anime: face("/_blob/39c4ff0f991c300c4d0f357729474694"), chibi: face("/_blob/f1a7088e32852ea85e2e84aefd924b62") },
  { name: "Yuki", winkuri: face("/_blob/9647a52ae002a76693d9b97187f741a8"), anime: face("/_blob/c8dae1d21f0043a65d673e27f3cee8d0"), chibi: face("/_blob/f26064760cee5384ea3deebfb6c24ebb") },
] as const;

export const POSES = [
  { id: "wave", label: ["Vẫy tay", "Wave"], img: face("/_blob/293c94a19928d190cc321889dbe46414") },
  { id: "cheer", label: ["Reo hò", "Cheer"], img: face("/_blob/4aa72523fb35e18c32909a49cc199765") },
  { id: "hold", label: ["Ôm đồ", "Hold"], img: face("/_blob/4891e83d033d678d04a0549f6464694c") },
  { id: "rest", label: ["Đứng yên", "Rest"], img: face("/_blob/cdcddc18ff23d9edfe2f4b4f4eaed2a3") },
] as const;

export const CAST = [
  { id: "c01", t: "pet", name: ["Mochi", "Mochi"], img: face("/_blob/293c94a19928d190cc321889dbe46414"), role: ["Thỏ bông", "Bunny plush"], desc: ["Áo hoodie hồng, tai thỏ cụp", "Pink hoodie, floppy bunny ears"], mood: ["Vui", "Happy"] },
  { id: "c02", t: "pet", name: ["Kuma", "Kuma"], img: face("/_blob/5d14a4018ba7e3a740b9a616cb8ed59e"), role: ["Gấu con", "Bear cub"], desc: ["Quần yếm xanh, tai gấu tròn", "Blue overalls, round bear ears"], mood: ["Cười lớn", "Laughing"] },
  { id: "c03", t: "magic", name: ["Luna", "Luna"], img: face("/_blob/ec1bb89d542184457aed49fffaacb380"), role: ["Phù thủy tập sự", "Apprentice witch"], desc: ["Mũ nhọn, áo choàng sao", "Pointy hat, starry cape"], mood: ["Tự mãn", "Smug"] },
  { id: "c04", t: "magic", name: ["Mầm", "Sprout"], img: face("/_blob/2eb77ff1705f5351e489dac957a74273"), role: ["Tinh linh mầm cây", "Sprout sprite"], desc: ["Một mầm lá mọc trên đầu", "A tiny sprout on top"], mood: ["Sung sướng", "Blissful"] },
  { id: "c05", t: "magic", name: ["Bé Vương", "Little Vuong"], img: face("/_blob/b6745ea1462c912a7aa8aa30d796d61a"), role: ["Công chúa tí hon", "Tiny princess"], desc: ["Vương miện vàng, váy hồng", "Gold crown, pink dress"], mood: ["Say đắm", "Smitten"] },
  { id: "c06", t: "pet", name: ["Kuro", "Kuro"], img: face("/_blob/92b4b4a3db2d0d750f1ba517fdbbc67b"), role: ["Mèo đen khó ở", "Grumpy black cat"], desc: ["Tai mèo, răng nanh, hay dỗi", "Cat ears, a fang, sulks a lot"], mood: ["Bực bội", "Annoyed"] },
  { id: "c07", t: "daily", name: ["Cam", "Cam"], img: face("/_blob/5ddf47e5de2d4725237c663caeb65c4e"), role: ["Nhóc tò mò", "Curious kiddo"], desc: ["Tóc xoăn cam, yếm vàng", "Orange curls, yellow overalls"], mood: ["Ngạc nhiên", "Surprised"] },
  { id: "c08", t: "daily", name: ["Nemu", "Nemu"], img: face("/_blob/86fbab211b35fbf2df9478211c275887"), role: ["Ngái ngủ", "Sleepyhead"], desc: ["Ôm gối, mắt lim dim", "Hugging a pillow, half asleep"], mood: ["Buồn ngủ", "Sleepy"] },
  { id: "c09", t: "magic", name: ["Hồ Ly", "Hồ Ly"], img: face("/_blob/b9eac6a3e673af3646e9572a919a39e4"), role: ["Hồ ly tinh nghịch", "Mischievous fox"], desc: ["Tai cáo, áo trắng viền đỏ", "Fox ears, white robe with red trim"], mood: ["Nháy mắt", "Winking"] },
  { id: "c10", t: "magic", name: ["Sao", "Sao"], img: face("/_blob/b01a2eb346f99671d30f8f762153fa11"), role: ["Thần tượng nhí", "Little idol"], desc: ["Hai búi tím, kẹp sao", "Lilac buns, star pin"], mood: ["Phấn khích", "Starstruck"] },
  { id: "c11", t: "daily", name: ["Bin", "Bin"], img: face("/_blob/10090a67a340feef8e618eb5949c15d7"), role: ["Game thủ nhí", "Little gamer"], desc: ["Tai nghe cam, hoodie cam", "Orange headphones and hoodie"], mood: ["Vui", "Happy"] },
  { id: "c12", t: "daily", name: ["Tí Hon", "Tiny"], img: face("/_blob/98dbbb002ad4df13372153f76477889a"), role: ["Mọt sách nhí", "Tiny bookworm"], desc: ["Kính tròn, ôm quyển sách", "Round glasses, hugging a book"], mood: ["Suy tư", "Thinking"] },
  { id: "c13", t: "pet", name: ["Bông", "Fluff"], img: face("/_blob/0103a282a51cbe06a1fe34dab0b12b34"), role: ["Cừu bông", "Fluffy lamb"], desc: ["Tóc trắng xoăn như len", "Wool-white curls"], mood: ["Ngại ngùng", "Shy"] },
  { id: "c14", t: "daily", name: ["Đậu", "Bean"], img: face("/_blob/b1fc4a13fe7b93b158f8083cc2930ebf"), role: ["Cô bé tóc tết", "Braids kid"], desc: ["Tóc tết, nơ hồng", "Braids and a pink bow"], mood: ["Cười lớn", "Laughing"] },
  { id: "c15", t: "magic", name: ["Ông Bụt", "Grandpa Wish"], img: face("/_blob/b3b0e08527c7c89885b364607d044fe3"), role: ["Ông tiên tí hon", "Tiny wise elder"], desc: ["Râu bạc, áo đỏ", "White beard, red robe"], mood: ["Vui", "Happy"] },
  { id: "c16", t: "pet", name: ["Kiki", "Kiki"], img: face("/_blob/f88f4fc730c8c797049c9a5bdfc66d8b"), role: ["Mèo hồng nghịch", "Playful pink cat"], desc: ["Lè lưỡi, tai mèo", "Blep, cat ears"], mood: ["Lè lưỡi", "Blep"] },
  { id: "c17", t: "magic", name: ["Rồng Nhí", "Baby Dragon"], img: face("/_blob/101de75c8d7c109cd44fbb4dd3798be7"), role: ["Rồng con nổi nóng", "Hot-headed dragonling"], desc: ["Sừng nhỏ, răng nanh", "Little horns, a fang"], mood: ["Giận dữ", "Furious"] },
  { id: "c18", t: "magic", name: ["Sương", "Mist"], img: face("/_blob/6a00634f7dc1ff981a77d61b33b8cd69"), role: ["Thiên thần ngái ngủ", "Dozy angel"], desc: ["Vầng hào quang, váy trắng", "A halo and a white dress"], mood: ["Sung sướng", "Blissful"] },
] as const;

/** Mười tám nét mặt của Mochi. */
export const EXPR = [
  { id: "neutral", mood: ["Bình thản", "Calm"], img: face("/_blob/0a0bcf8d187d0079b910935efda23d8c") },
  { id: "happy", mood: ["Vui", "Happy"], img: face("/_blob/dd539583160a8713131028fe19a290f1") },
  { id: "laugh", mood: ["Cười lớn", "Laughing"], img: face("/_blob/bc6e16cdf97506fb3e75a683ff9fda6c") },
  { id: "love", mood: ["Say đắm", "Smitten"], img: face("/_blob/b0eb56eecdd9afe04e468c7b429d63ee") },
  { id: "blissful", mood: ["Sung sướng", "Blissful"], img: face("/_blob/c3e86a0325c31d5a30b26213cd997fb4") },
  { id: "shy", mood: ["Ngại ngùng", "Shy"], img: face("/_blob/db716bace47798862238f74dcd670793") },
  { id: "smug", mood: ["Tự mãn", "Smug"], img: face("/_blob/6e5d2c27a2f7c6cb2366100c6f613028") },
  { id: "angry", mood: ["Bực bội", "Annoyed"], img: face("/_blob/bf89f33c8d2541202225aa927afe3759") },
  { id: "furious", mood: ["Giận dữ", "Furious"], img: face("/_blob/7c9711834064acedea588a8cd67fa23f") },
  { id: "sad", mood: ["Buồn", "Sad"], img: face("/_blob/73e6088539ba4fcdb015d7735258736e") },
  { id: "cry", mood: ["Khóc", "Crying"], img: face("/_blob/3de7f214e084f51da28225a51e6fa383") },
  { id: "surprised", mood: ["Ngạc nhiên", "Surprised"], img: face("/_blob/a400313928b4d59224283c94c82977b4") },
  { id: "scared", mood: ["Sợ hãi", "Scared"], img: face("/_blob/389dd7392e86fcb3a13c671743daca0c") },
  { id: "nervous", mood: ["Lo lắng", "Nervous"], img: face("/_blob/e19d6411ffa0ab6ddeda68209f8c6fc1") },
  { id: "sleepy", mood: ["Buồn ngủ", "Sleepy"], img: face("/_blob/1ed990ef1333d2876096c2961113612f") },
  { id: "wink", mood: ["Nháy mắt", "Winking"], img: face("/_blob/29f5d006d66d6d2821fced7ef298958d") },
  { id: "dizzy", mood: ["Choáng váng", "Dizzy"], img: face("/_blob/8f5abad27c374bc40566f67247915eef") },
  { id: "starstruck", mood: ["Phấn khích", "Starstruck"], img: face("/_blob/0771cdd4eedf9c08f4a82d1e65729f23") },
] as const;
