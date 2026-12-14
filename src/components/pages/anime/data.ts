// Sinh tự động từ bộ sinh bảng thiết kế (S/gen). Ảnh là gương mặt SVG trong public/faces.
import { face } from "@/lib/faces";

export const IMG = {
  "a01": face("/_blob/53855d476e172b3928492a8508a132c5"),
  "a02": face("/_blob/5ae90cf8877660a93eb5f8c73667afc8"),
  "a03": face("/_blob/5d80a9b3bdd4e2b1180d9e07f7c773ec"),
  "a08": face("/_blob/77f5baad20219f19be769806cfb4946f"),
  "a09": face("/_blob/451234d7794a315d695bc24b28c575fe"),
  "a12": face("/_blob/44f2f84ba79654b2fe7f66195ae4ae3f"),
  "a15": face("/_blob/e6b68a237c57b84f46159efe92f5464f"),
  "a19": face("/_blob/f4503d5c1bb51fcdc362eb4c0e8472ef"),
} as const;

export const GROUPS = [
  { id: "school", label: ["Học đường", "School"] },
  { id: "quest", label: ["Phiêu lưu", "Adventure"] },
  { id: "life", label: ["Đời thường", "Everyday"] },
] as const;

/** Cùng một người, hai nét vẽ. */
export const PAIRS = [
  { name: "Ren", flat: face("/_blob/a84c4a4b514b01d9ceeb76db544b0dc9"), anime: face("/_blob/5ae90cf8877660a93eb5f8c73667afc8") },
  { name: "Kana", flat: face("/_blob/f9c449a9017b795f6d3345255c6bb273"), anime: face("/_blob/5d80a9b3bdd4e2b1180d9e07f7c773ec") },
  { name: "Yuki", flat: face("/_blob/aeefcff3dcb054d7058a7bba83333b84"), anime: face("/_blob/4db733008d831a6f11db77b999b7e185") },
  { name: "Akane", flat: face("/_blob/4d5cd8b9591d3642dc40e05b5ac49449"), anime: face("/_blob/44475f70908f18475b9aa3727ae343b4") },
  { name: "Mochi", flat: face("/_blob/3348abe87671c171987b8cd3e63bbfba"), anime: face("/_blob/77f5baad20219f19be769806cfb4946f") },
  { name: "Haruto", flat: face("/_blob/97de361a191356f6776b1f32e2fa47f8"), anime: face("/_blob/64315c47a5f9f102f1050fcae0ef9dc5") },
] as const;

export const CAST = [
  { id: "a01", g: "school", name: ["Hikari", "Hikari"], img: face("/_blob/53855d476e172b3928492a8508a132c5"), role: ["Cô nàng năng nổ", "Genki girl"], desc: ["Tóc hồng dài, một sợi ahoge", "Long pink hair, one ahoge"], mood: ["Vui", "Happy"] },
  { id: "a02", g: "quest", name: ["Ren", "Ren"], img: face("/_blob/5ae90cf8877660a93eb5f8c73667afc8"), role: ["Cậu chàng chính diện", "Spiky hero"], desc: ["Tóc dựng, răng nanh, băng dán", "Spiky hair, fang, plaster"], mood: ["Cười lớn", "Laughing"] },
  { id: "a03", g: "school", name: ["Kana", "Kana"], img: face("/_blob/5d80a9b3bdd4e2b1180d9e07f7c773ec"), role: ["Tsundere hai bím", "Twin-tail tsundere"], desc: ["Hai bím vàng, nơ đỏ to", "Golden twin tails, big red bow"], mood: ["Bực bội", "Annoyed"] },
  { id: "a04", g: "school", name: ["Sora", "Sora"], img: face("/_blob/13907c38af5bd13044aafe58ba0dca38"), role: ["Đối thủ lạnh lùng", "Cool rival"], desc: ["Tóc rẽ ngôi xanh đen, mắt đỏ", "Navy side part, red eyes"], mood: ["Tự mãn", "Smug"] },
  { id: "a05", g: "school", name: ["Yuki", "Yuki"], img: face("/_blob/4db733008d831a6f11db77b999b7e185"), role: ["Tiểu thư mái bằng", "Hime-cut kuudere"], desc: ["Mái bằng đen, mắt tím", "Black hime cut, violet eyes"], mood: ["Bình thản", "Calm"] },
  { id: "a06", g: "school", name: ["Shiori", "Shiori"], img: face("/_blob/24570d871cf0bd602eb52024ecbf3395"), role: ["Senpai đeo kính", "Glasses senpai"], desc: ["Tóc bob bạc, kính tròn", "Silver bob, round glasses"], mood: ["Suy tư", "Thinking"] },
  { id: "a07", g: "school", name: ["Akane", "Akane"], img: face("/_blob/44475f70908f18475b9aa3727ae343b4"), role: ["Nữ thể thao", "Sporty ace"], desc: ["Đuôi ngựa đỏ, kẹp sao", "Red ponytail, star pin"], mood: ["Ngạc nhiên", "Surprised"] },
  { id: "a08", g: "quest", name: ["Mochi", "Mochi"], img: face("/_blob/77f5baad20219f19be769806cfb4946f"), role: ["Bạn tai mèo", "Cat-ear friend"], desc: ["Tai mèo, răng nanh nhỏ", "Cat ears, tiny fang"], mood: ["Sung sướng", "Blissful"] },
  { id: "a09", g: "life", name: ["Momo", "Momo"], img: face("/_blob/451234d7794a315d695bc24b28c575fe"), role: ["Cô bé búi tóc", "Bun-haired sweetie"], desc: ["Hai búi tóc hồng phấn", "Two pastel pink buns"], mood: ["Say đắm", "Smitten"] },
  { id: "a10", g: "quest", name: ["Kohaku", "Kohaku"], img: face("/_blob/bed9edb59b431fb4816b12e91ad175ec"), role: ["Hồ ly e thẹn", "Shy fox spirit"], desc: ["Tai cáo, tóc kem gợn sóng", "Fox ears, cream waves"], mood: ["Ngại ngùng", "Shy"] },
  { id: "a11", g: "school", name: ["Tetsu", "Tetsu"], img: face("/_blob/dda811d6df53ad75ee5849598f687046"), role: ["Đầu gấu tốt bụng", "Soft-hearted delinquent"], desc: ["Tóc dựng đen, băng dán má", "Black spikes, cheek plaster"], mood: ["Giận dữ", "Furious"] },
  { id: "a12", g: "quest", name: ["Midori", "Midori"], img: face("/_blob/44f2f84ba79654b2fe7f66195ae4ae3f"), role: ["Nhà thực vật học", "Plant nerd"], desc: ["Tóc xoăn xanh lá", "Green curls"], mood: ["Phấn khích", "Starstruck"] },
  { id: "a13", g: "life", name: ["Lumi", "Lumi"], img: face("/_blob/514fc3f33e757fcf58c1aeb55e029cda"), role: ["Thần tượng sân khấu", "Stage idol"], desc: ["Tóc tím oải hương, kẹp sao", "Lavender hair, star pin"], mood: ["Nháy mắt", "Winking"] },
  { id: "a14", g: "quest", name: ["Nanami", "Nanami"], img: face("/_blob/f872424019f2900cc6ae71e1894f445d"), role: ["Thiếu nữ phép thuật", "Magical girl"], desc: ["Tóc bạc hà, nơ đỏ", "Mint waves, red bow"], mood: ["Tò mò", "Curious"] },
  { id: "a15", g: "school", name: ["Nemu", "Nemu"], img: face("/_blob/e6b68a237c57b84f46159efe92f5464f"), role: ["Kuudere buồn ngủ", "Sleepy kuudere"], desc: ["Bob xanh nhạt, luôn ngái ngủ", "Pale-blue bob, always drowsy"], mood: ["Buồn ngủ", "Sleepy"] },
  { id: "a16", g: "life", name: ["Reika", "Reika"], img: face("/_blob/db0a799de6d1d3c48fc2532fd33dc664"), role: ["Tiểu thư kiêu kỳ", "Haughty ojou-sama"], desc: ["Tóc vàng gợn, nơ lụa", "Golden waves, silk bow"], mood: ["Tự mãn", "Smug"] },
  { id: "a17", g: "school", name: ["Haruto", "Haruto"], img: face("/_blob/64315c47a5f9f102f1050fcae0ef9dc5"), role: ["Mọt sách hay lo", "Anxious bookworm"], desc: ["Kính vuông, tóc nâu rẽ ngôi", "Square glasses, brown side part"], mood: ["Lo lắng", "Nervous"] },
  { id: "a18", g: "school", name: ["Daichi", "Daichi"], img: face("/_blob/6d2b1cb906700a02d04dabd93b66338b"), role: ["Đội trưởng nhiệt huyết", "Fired-up captain"], desc: ["Băng đô, nụ cười tươi", "Headband, big grin"], mood: ["Vui", "Happy"] },
  { id: "a19", g: "life", name: ["Thầy Gen", "Master Gen"], img: face("/_blob/f4503d5c1bb51fcdc362eb4c0e8472ef"), role: ["Ông thầy già", "Old sensei"], desc: ["Đầu hói, râu bạc, kính tròn", "Bald, white beard, round glasses"], mood: ["Vui", "Happy"] },
  { id: "a20", g: "life", name: ["Bé Pochi", "Bé Pochi"], img: face("/_blob/ab1bcba72d04f8f30b01d555818028df"), role: ["Nhóc tì lém lỉnh", "Cheeky kid"], desc: ["Tóc cam dựng, răng sún", "Orange spikes, missing-tooth grin"], mood: ["Cười lớn", "Laughing"] },
  { id: "a21", g: "life", name: ["Kiri", "Kiri"], img: face("/_blob/e718dc19e666ffa7ecc7824a6f4e716a"), role: ["Game thủ", "Gamer"], desc: ["Tai nghe, tóc tím", "Headphones, purple hair"], mood: ["Tự mãn", "Smug"] },
  { id: "a22", g: "quest", name: ["Sayo", "Sayo"], img: face("/_blob/74394a6aa4d3567e124bbd9e9d43a6aa"), role: ["Thiếu nữ đền thờ", "Shrine maiden"], desc: ["Tóc đen dài, nơ đỏ", "Long black hair, red bow"], mood: ["Sung sướng", "Blissful"] },
  { id: "a23", g: "life", name: ["Sebas", "Sebas"], img: face("/_blob/b28c4d38d6afb12a043efee869dab3b9"), role: ["Quản gia điềm tĩnh", "Calm butler"], desc: ["Tóc bạc chải gọn", "Neat silver hair"], mood: ["Chán chường", "Unimpressed"] },
  { id: "a24", g: "quest", name: ["Kuro", "Kuro"], img: face("/_blob/8edf5851ec3557a2475b11447f49bc2f"), role: ["Phản diện tóc trắng", "White-haired villain"], desc: ["Tóc trắng, mắt đỏ", "White hair, red eyes"], mood: ["Nghi ngờ", "Suspicious"] },
] as const;

/** Mười tám nét mặt của Hikari. */
export const EXPR = [
  { id: "neutral", mood: ["Bình thản", "Calm"], img: face("/_blob/5f288ffa09d4ff0d56615b3677c1a560") },
  { id: "happy", mood: ["Vui", "Happy"], img: face("/_blob/53855d476e172b3928492a8508a132c5") },
  { id: "laugh", mood: ["Cười lớn", "Laughing"], img: face("/_blob/ca53975f270de9986e042df11c616fa6") },
  { id: "love", mood: ["Say đắm", "Smitten"], img: face("/_blob/b84023609122f93259b1c696c0e092b2") },
  { id: "blissful", mood: ["Sung sướng", "Blissful"], img: face("/_blob/e769009212f3f0175e42cee4528948e0") },
  { id: "shy", mood: ["Ngại ngùng", "Shy"], img: face("/_blob/398199814a8d3ce9e01b4be481cab7ca") },
  { id: "smug", mood: ["Tự mãn", "Smug"], img: face("/_blob/9e769eae9c95508cd76cd45b91448fa2") },
  { id: "angry", mood: ["Bực bội", "Annoyed"], img: face("/_blob/c30212c9da20db3aacbd90d1f0e451bd") },
  { id: "furious", mood: ["Giận dữ", "Furious"], img: face("/_blob/822174eb1126b6771430447a7ed03258") },
  { id: "sad", mood: ["Buồn", "Sad"], img: face("/_blob/e230fecaf73ceee4869a7257550bdbc0") },
  { id: "cry", mood: ["Khóc", "Crying"], img: face("/_blob/16e447d962cd2f6d95ee4b24779a3ed4") },
  { id: "surprised", mood: ["Ngạc nhiên", "Surprised"], img: face("/_blob/f28a049df0358c9984350c567234c301") },
  { id: "scared", mood: ["Sợ hãi", "Scared"], img: face("/_blob/939e31081f1ae46dbd8346f39eccf38c") },
  { id: "nervous", mood: ["Lo lắng", "Nervous"], img: face("/_blob/f901fd793f3dd63d8e9d99d664c9e0a8") },
  { id: "sleepy", mood: ["Buồn ngủ", "Sleepy"], img: face("/_blob/a47dc0803df6aa8e790bd7ff507a879b") },
  { id: "wink", mood: ["Nháy mắt", "Winking"], img: face("/_blob/48dbea6c9a749473d504d17371efe22b") },
  { id: "dizzy", mood: ["Choáng váng", "Dizzy"], img: face("/_blob/573a209caf47e4f26a1531d5167b38b3") },
  { id: "starstruck", mood: ["Phấn khích", "Starstruck"], img: face("/_blob/2c263fe65c6101069dea23a59f5ea283") },
] as const;
