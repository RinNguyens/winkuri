import { face } from "@/lib/faces";

// Ảnh dùng trên trang Tài liệu (lấy đúng từ bộ sinh docs4.py).
const B = (id: string) => face("/_blob/" + id);

export const HU: Record<string, string> = {
  neutral: B("3a2598aa7c5d85bb77927fad891812c5"), happy: B("f0bbdbe62952dee93125bdbf1ec9964b"), laugh: B("90e14b3cdfc7ad07c99a7bb6d4e8444c"),
  love: B("8fff44619e478f7251e984eb8769262b"), blissful: B("db18507cc886154b6ffa93c3e41aec0f"), shy: B("1f04d670215b5c686cd0c3a281b50ae1"),
  smug: B("b1d8b95c445bd3644d5869a10c24d0e8"), suspicious: B("03a866dc2106ccf87f478c5b38a89a04"), unimpressed: B("3ed8146e75213e17a0bf1f4dd93242fd"),
  thinking: B("0fed5794187add039f53dd7621ebec12"), curious: B("a49efefb1d8ed4482cec8c7b119b5a39"), angry: B("90c8d35f36d389476fe8086e663403d4"),
  furious: B("ea1c4fbb6b34096d411e3347666432dd"), sad: B("404b25f46bdbaa91fa7f41e4ce779c82"), cry: B("266c512c21c3f06096d4af02a23d8db1"),
  surprised: B("ddb890922902016770e74250727e5d48"), scared: B("d76542f4ef390ccdcfaa59ed38c6fbfe"), nervous: B("7b2ff59cbf9e53ca3c1dbd5180b2b51a"),
  sleepy: B("b26589188e647da7c4a77909b12062f8"), asleep: B("4d2fe5ffa164fe1d8a7635e683e6f368"), yawn: B("47b66466a4970c3313c5abaa5f77c4c5"),
  wink: B("87ff0ea225d5b1b65cc7035ac7dadfe4"), dizzy: B("ef763a0f0d15390552f7d7655ee7059d"), starstruck: B("75679a21b22c2ce59e87264c0ce90749"),
  disgusted: B("5bbde0b6e0b08bfad562d356f060cd95"), blep: B("7f2ec8cf5ab45c404ee11f4a2f0a5b97"),
};
/** Thứ tự 26 biểu cảm ở mục Biểu cảm. */
export const ORDER = Object.keys(HU);

const CAT: Record<string, string> = {
  happy: B("fd1cac34685f97004af84cb1b03b10fd"), laugh: B("4bcb7baa787d76ab5bf902bef8a3f99e"), wink: B("fabbeaae601621a4b82edc1fbfa7b11a"),
  shy: B("7c4008b2f53b05fb385474e45cef02dd"), love: B("86e3c6a02d41cb76d3308e7e5a3e10ac"), surprised: B("0a7a34148f94634a0f39d280983b0e78"),
  smug: B("773d2b8ccbd89e7167cad4c13422c8e9"), sleepy: B("8c86091831570ad06f57abadf48fbafd"), cry: B("1bdac11a4d46ceeb326b970ac3136ea3"),
  angry: B("54d4e05619b8a813c99f38da6f675607"), starstruck: B("d2be72e330ebe87fa151d5554ed9ddae"), neutral: B("9c0f2ad493705f6baace212248f62cff"),
};
const ANIME: Record<string, string> = {
  happy: B("53855d476e172b3928492a8508a132c5"), laugh: B("ca53975f270de9986e042df11c616fa6"), wink: B("48dbea6c9a749473d504d17371efe22b"),
  shy: B("398199814a8d3ce9e01b4be481cab7ca"), love: B("b84023609122f93259b1c696c0e092b2"), surprised: B("f28a049df0358c9984350c567234c301"),
  smug: B("9e769eae9c95508cd76cd45b91448fa2"), sleepy: B("a47dc0803df6aa8e790bd7ff507a879b"), cry: B("16e447d962cd2f6d95ee4b24779a3ed4"),
  angry: B("c30212c9da20db3aacbd90d1f0e451bd"), starstruck: B("2c263fe65c6101069dea23a59f5ea283"), neutral: B("5f288ffa09d4ff0d56615b3677c1a560"),
};
const CHIBI: Record<string, string> = {
  happy: B("dd539583160a8713131028fe19a290f1"), laugh: B("bc6e16cdf97506fb3e75a683ff9fda6c"), wink: B("29f5d006d66d6d2821fced7ef298958d"),
  shy: B("db716bace47798862238f74dcd670793"), love: B("b0eb56eecdd9afe04e468c7b429d63ee"), surprised: B("a400313928b4d59224283c94c82977b4"),
  smug: B("6e5d2c27a2f7c6cb2366100c6f613028"), sleepy: B("1ed990ef1333d2876096c2961113612f"), cry: B("3de7f214e084f51da28225a51e6fa383"),
  angry: B("bf89f33c8d2541202225aa927afe3759"), starstruck: B("0771cdd4eedf9c08f4a82d1e65729f23"), neutral: B("0a0bcf8d187d0079b910935efda23d8c"),
};
export const IMG = {
  catCurious: B("48611708c17d8b7488236293470be346"),
  dogBlep: B("a05bfe7e66ef2ee2c7aa11314be43cef"),
  animeHappy: ANIME.happy, animeWink: ANIME.wink, chibiHappy: CHIBI.happy, chibiStar: CHIBI.starstruck,
};
export const SPECIES: [string, string][] = [
  ["human", HU.happy], ["cat", B("16c58f2585c8285e4a0d9c55ad8373f0")], ["dog", B("627698811225e4660e215122360102e4")],
  ["bear", B("eb75ba3f96aef8f8904d53c775865513")], ["panda", B("b41815e08503234d898ab35a91d89ff2")], ["rabbit", B("893a53f3b7966fb4bb4038a6b7f1fd60")],
  ["fox", B("e3d5200e11eb716430ba08f89e1792c1")], ["frog", B("be181435b368238194a931bd2cd569dc")], ["owl", B("fa834559f1c005d46643eb6d02b14b33")],
  ["mouse", B("bb666c001a9ec4a97d62ba18d95c1b6f")],
];

/** 12 biểu cảm của sân thử và nhãn tiếng Việt (EXL). */
export const PG_EX: [string, string][] = [
  ["happy", "Vui"], ["laugh", "Cười lớn"], ["wink", "Nháy mắt"], ["shy", "Ngại ngùng"], ["love", "Say đắm"], ["surprised", "Ngạc nhiên"],
  ["smug", "Tự mãn"], ["sleepy", "Buồn ngủ"], ["cry", "Khóc"], ["angry", "Bực bội"], ["starstruck", "Phấn khích"], ["neutral", "Bình thản"],
];
/** Nét vẽ của sân thử: nhãn, prop thêm vào mã, bộ ảnh, tên khớp với ảnh (chibi dùng Mochi). */
export const PG_ART: { label: string; prop: string; set: Record<string, string>; name: string }[] = [
  { label: "Winkuri · người", prop: "", set: HU, name: "Thảo Vy" },
  { label: "Winkuri · mèo", prop: ' species="cat"', set: CAT, name: "Mochi" },
  { label: "Anime", prop: ' art="anime"', set: ANIME, name: "Hikari" },
  { label: "Chibi", prop: ' art="chibi"', set: CHIBI, name: "Mochi" },
];

export const NAV: [string, [string, string][]][] = [
  ["Bắt đầu", [["intro", "Giới thiệu"], ["install", "Cài đặt"], ["usage", "Dùng nhanh"]]],
  ["Hướng dẫn", [["play", "Sân thử"], ["art", "Nét vẽ và loài"], ["expr", "Biểu cảm"], ["static", "SVG tĩnh"]]],
  ["Tham chiếu", [["props", "Tuỳ chọn"], ["methods", "Phương thức"], ["events", "Sự kiện"]]],
  ["Khác", [["faq", "Câu hỏi thường gặp"]]],
];
