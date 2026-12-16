# Winkuri — website

[English](README.md)

Website giới thiệu **Winkuri**: bộ khuôn mặt SVG "sống" cho người và động vật. Mắt nhìn theo con trỏ, biết chớp và đổi cảm xúc.

- Bản đang chạy: https://winkuri.vercel.app (tên miền chính dự kiến: winkuri.com)
- Mã nguồn: https://github.com/RinNguyens/winkuri
- Thiết kế gốc: canvas "Winkuri web design". Website này là bản dựng lại bằng code của canvas đó.

---

## Mục lục

1. [Công nghệ](#công-nghệ)
2. [Chạy trên máy](#chạy-trên-máy)
3. [Các lệnh](#các-lệnh)
4. [Các trang](#các-trang)
5. [Cấu trúc thư mục](#cấu-trúc-thư-mục)
6. [Hai ngôn ngữ (i18n)](#hai-ngôn-ngữ-i18n)
7. [Giao diện sáng / tối và màu](#giao-diện-sáng--tối-và-màu)
8. [Font chữ](#font-chữ)
9. [Gương mặt (ảnh SVG)](#gương-mặt-ảnh-svg)
10. [Âm thanh](#âm-thanh)
11. [Link GitHub](#link-github)
12. [Trang Premium](#trang-premium)
13. [Thêm một trang mới](#thêm-một-trang-mới)
14. [Deploy](#deploy)
15. [Lưu ý khi sửa mã](#lưu-ý-khi-sửa-mã)

---

## Công nghệ

| Phần | Dùng gì |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, `cacheComponents`, Turbopack) |
| UI | React 19, [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) (kiểu `radix-nova`, trên Radix UI) |
| Icon | [lucide-react](https://lucide.dev) và vài icon SVG tự vẽ trong `src/components/site/icons.tsx` |
| Sáng / tối | [next-themes](https://github.com/pacocoursey/next-themes) |
| Ngôn ngữ | TypeScript (strict) |
| Hosting | [Vercel](https://vercel.com), project `winkuri`, nối với GitHub |

Website không cần database, không cần API và không cần biến môi trường nào để chạy.

## Chạy trên máy

Cần **Node.js 20.9 trở lên** (Next.js 16 yêu cầu) và npm.

```bash
git clone https://github.com/RinNguyens/winkuri.git
cd winkuri
npm install
npm run dev -- --port 3100
```

Mở trình duyệt:

- http://localhost:3100 : tiếng Anh (mặc định)
- http://localhost:3100/vi : tiếng Việt

## Các lệnh

| Lệnh | Làm gì |
| --- | --- |
| `npm run dev` | Chạy server phát triển, có tự tải lại khi sửa mã (mặc định cổng 3000; thêm `-- --port 3100` để đổi cổng) |
| `npm run build` | Build bản production và kiểm tra kiểu TypeScript. Lỗi kiểu làm build hỏng, nên chạy lệnh này trước khi push |
| `npm run start` | Chạy bản đã build (cần `npm run build` trước) |

Dự án chưa có bộ test tự động và chưa cài ESLint. `npm run build` là bước kiểm tra chính.

## Các trang

Tiếng Anh nằm ở đường dẫn gốc, tiếng Việt nằm dưới `/vi`.

| Trang | Tiếng Anh | Tiếng Việt | Mã |
| --- | --- | --- | --- |
| Trang chủ | `/` | `/vi` | `src/components/pages/home` |
| Thư viện | `/library` | `/vi/library` | `src/components/pages/library` |
| Mọi người | `/people` | `/vi/people` | `src/components/pages/people` |
| Anime | `/anime` | `/vi/anime` | `src/components/pages/anime` |
| Chibi | `/chibi` | `/vi/chibi` | `src/components/pages/chibi` |
| Phong cách | `/styles` | `/vi/styles` | `src/components/pages/styles` |
| Tài liệu | `/docs` | `/vi/docs` | `src/components/pages/docs` |
| Premium (gói 1 năm và trọn đời) | `/premium` | `/vi/premium` | `src/components/pages/premium` |
| Hệ thiết kế | `/system` | `/vi/system` | `src/components/pages/system` |
| 404 | mọi đường dẫn không có trang | | `src/app/[lang]/not-found.tsx` |

Ghi chú:

- **Hệ thiết kế (`/system`)** đang ẩn khỏi menu và đặt `noindex`, nhưng vẫn mở được bằng đường dẫn. Muốn hiện lại trên menu, thêm `["Hệ thiết kế", "system"]` vào `NAV` trong `src/components/site/header.tsx`.
- Link cũ dạng `/en/...` tự chuyển (307) về đường dẫn gốc, nên link đã chia sẻ trước đây vẫn mở được.

## Cấu trúc thư mục

```text
.
├── public/
│   └── faces/              # 475 ảnh SVG gương mặt (anime, cast, chibi, people, styles)
├── src/
│   ├── proxy.ts            # Định tuyến ngôn ngữ: viết lại "/" thành "/en", giữ nguyên "/vi"
│   ├── app/
│   │   ├── globals.css     # Bảng màu sáng/tối, nối Tailwind với shadcn
│   │   ├── fonts/          # Font tự phục vụ (.woff2), chia phần Latin và phần dấu tiếng Việt
│   │   ├── icon.svg, apple-icon.png
│   │   └── [lang]/         # Mọi trang, mỗi trang một thư mục; [lang] là "en" hoặc "vi"
│   │       ├── layout.tsx  # <html lang>, font, ThemeProvider, SoundFx, metadata chung
│   │       ├── page.tsx    # Trang chủ
│   │       ├── library/ people/ anime/ chibi/ styles/ docs/ premium/ system/
│   │       ├── not-found.tsx, [...missing]/  # Trang 404
│   │       └── by-lang.tsx # Chọn bản en/vi ở phía trình duyệt (dùng cho 404)
│   ├── components/
│   │   ├── site/           # Khung chung: header, footer, nút sáng/tối, âm thanh, viên "npm i winkuri", PointerEyes
│   │   ├── pages/<trang>/  # Nội dung từng trang: index.tsx, data.ts, CSS riêng nếu cần
│   │   └── ui/             # Thành phần shadcn/ui
│   ├── i18n/
│   │   ├── index.ts        # LANGS, makeT/t(), href(), alternatesFor()
│   │   └── en.json         # Từ điển Việt → Anh
│   └── lib/
│       ├── faces.ts        # face("/_blob/<id>") → đường dẫn ảnh trong public/faces
│       ├── blob-map.json   # Bảng mã ảnh của bản thiết kế → tệp SVG
│       ├── links.ts        # Mọi link GitHub của website
│       ├── sfx.ts          # Hiệu ứng âm thanh, tổng hợp bằng Web Audio
│       └── utils.ts        # cn() gộp class Tailwind
├── components.json         # Cấu hình shadcn/ui
├── next.config.ts
└── AGENTS.md               # Ghi chú cho trợ lý AI về Next.js 16 (do `next dev` tự thêm)
```

Mỗi thư mục trong `src/app/[lang]/<trang>/page.tsx` chỉ làm hai việc: đặt metadata (tiêu đề, canonical, hreflang) và bọc nội dung trong `PageShell`. Nội dung thật nằm trong `src/components/pages/<trang>/`.

## Hai ngôn ngữ (i18n)

### Định tuyến

- Mọi trang nằm dưới `src/app/[lang]`, với `lang` là `en` hoặc `vi` (khai báo ở `LANGS` trong `src/i18n/index.ts`).
- `src/proxy.ts` (Next.js 16 gọi middleware là "proxy") xử lý đường dẫn:
  - `/vi/...` giữ nguyên, ra bản tiếng Việt.
  - `/en/...` chuyển hướng về đường dẫn không có tiền tố.
  - Mọi đường dẫn khác được viết lại thành `/en/...` ở phía server, nên tiếng Anh có địa chỉ gọn (`/library`).
- Luôn tạo link nội bộ bằng `href(lang, route, hash?)`. Hàm này tự thêm `/vi` khi cần, ví dụ `href("vi", "docs", "#faq")` cho ra `/vi/docs#faq`. Đừng viết tay đường dẫn có tiền tố.
- `alternatesFor(lang, route)` tạo canonical và hreflang (`en`, `vi`, `x-default` trỏ về bản tiếng Anh) cho từng trang.

### Viết chữ trên trang

Chữ trong mã được **viết bằng tiếng Việt** và bọc trong `t()`:

```tsx
import { makeT, type Lang } from "@/i18n";

export function Hello({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  return (
    <>
      <h2>{t("Thư viện")}</h2>                                  {/* bản Anh lấy từ en.json */}
      <p>{t("Chưa thấy câu của bạn?", "Question not here?")}</p>  {/* bản Anh viết ngay tại chỗ */}
    </>
  );
}
```

- Với `lang = "vi"`, `t()` trả về nguyên câu tiếng Việt.
- Với `lang = "en"`, `t()` lấy tham số thứ hai nếu có; không có thì tra câu đó trong `src/i18n/en.json`.
- Câu nào **không có trong từ điển và không có tham số thứ hai sẽ hiện nguyên tiếng Việt** ở bản tiếng Anh. Khi thêm chữ mới, hoặc truyền bản tiếng Anh làm tham số thứ hai, hoặc thêm câu vào `en.json`.

Cấu trúc `en.json`:

| Khoá | Chứa gì |
| --- | --- |
| `D` | Từ điển chính: câu tiếng Việt đầy đủ → câu tiếng Anh |
| `LOW` | Từ chỉ cảm xúc, trạng thái, viết thường (vd. "vui", "buồn ngủ"), dùng để ghép câu kiểu "Tên, cảm xúc" |
| `SPC` | Tên loài (mèo, chó…) |
| `TRAIT_L` | Tính cách |
| `EXL` | Nhãn 12 biểu cảm của sân thử trên trang Tài liệu |

`toEn()` trong `src/i18n/index.ts` còn tự dịch vài mẫu câu ghép, ví dụ "Mèo Mochi, vui" hay "mèo · tính tò mò · #3", nên không cần thêm từng tổ hợp vào từ điển.

## Giao diện sáng / tối và màu

- `next-themes` đặt class `dark` lên `<html>`, mặc định theo cài đặt hệ thống. Nút đổi nằm trong `src/components/site/theme.tsx`.
- Bảng màu nằm trong `src/app/globals.css`:
  - Biến `--w-*` trong `:root` (sáng) và `.dark` (tối) là màu của Winkuri.
  - Khối `@theme inline` nối các biến đó vào Tailwind, nên trong mã dùng class như `bg-surf`, `bg-bg2`, `bg-sunk`, `text-ink`, `text-ink2`, `bg-brand`, `text-brand-text`, `bg-btn`, `text-btn-ink`, `border-line`, `shadow-soft`…
  - Biến của shadcn (`--background`, `--primary`…) cũng được đặt ở đây, để các thành phần trong `src/components/ui` khớp màu.
- Muốn đổi một màu, sửa biến `--w-*` ở **cả** `:root` lẫn `.dark`.

## Font chữ

| Vai trò | Font | Class Tailwind |
| --- | --- | --- |
| Tiêu đề | Baloo 2 (700–800) | `font-display` |
| Chữ thường | Nunito (400–800) | `font-sans` (mặc định) |
| Mã | JetBrains Mono (400–500) | `font-mono` |

- Font được tự phục vụ từ `src/app/fonts/` qua `next/font/local`, không gọi Google Fonts lúc chạy. Tệp lấy từ Google Fonts, giấy phép SIL OFL.
- Mỗi font chia hai tệp: phần chữ Latin và phần dấu tiếng Việt, khai báo `unicode-range` riêng. Trang tiếng Anh chỉ tải tệp Latin, trang tiếng Việt tải thêm phần dấu (nhẹ hơn khoảng 70KB mỗi trang so với cách Google chia ba tệp).
- Cấu hình nằm ở đầu `src/app/[lang]/layout.tsx`.

## Gương mặt (ảnh SVG)

- 475 ảnh SVG trong `public/faces/`, chia theo nhóm:

  | Thư mục | Số ảnh | Dùng ở |
  | --- | --- | --- |
  | `anime/` | 48 | trang Anime |
  | `cast/` | 107 | trang chủ, Thư viện, các thẻ nhân vật |
  | `chibi/` | 67 | trang Chibi |
  | `people/` | 94 | trang Mọi người |
  | `styles/` | 159 | trang Phong cách |

- Đây đúng là những ảnh dùng trên canvas thiết kế. Trong mã, ảnh được gọi bằng mã gốc của bản thiết kế:

  ```tsx
  import { face } from "@/lib/faces";
  <img src={face("/_blob/ef763a0f0d15390552f7d7655ee7059d")} alt="" />
  ```

  `face()` tra mã trong `src/lib/blob-map.json` để ra đường dẫn thật (vd. `/faces/cast/c0.svg`). Gọi một mã không có trong bảng sẽ báo lỗi ngay khi build, nên không lọt ảnh hỏng ra ngoài.
- Thêm ảnh mới: chép tệp SVG vào thư mục phù hợp trong `public/faces/`, thêm một dòng `"<mã>": "/faces/<nhóm>/<tên>.svg"` vào `blob-map.json`.
- **Mắt nhìn theo con trỏ:** bọc vùng chứa ảnh trong `PointerEyes` (`src/components/site/pointer-eyes.tsx`). Thành phần này đặt biến `--mx`/`--my` (−1…1) theo vị trí con trỏ; con ngươi có class `.pk-pupil` dùng hai biến đó để dịch chuyển. Con trỏ đứng yên quá 2,4 giây thì mắt tự đảo quanh. Người dùng bật "giảm chuyển động" thì mắt vẫn nhìn theo nhưng không trôi mượt và không tự đảo.
- Trang Thư viện cho tải nhiều ảnh cùng lúc thành tệp ZIP, đóng gói ngay trong trình duyệt bằng `src/components/pages/library/zip.ts` (không cần thư viện ngoài).

## Âm thanh

Website có tiếng động nhỏ khi bấm và khi các gương mặt làm gì đó (va nhau, bật ra, bập bẹ). Tiếng được tổng hợp bằng Web Audio trong `src/lib/sfx.ts`, không tải tệp âm thanh nào.

- Chỉ kêu sau khi người xem đã chạm, bấm hoặc gõ phím (trình duyệt bắt vậy), nên lúc mở trang luôn im.
- Nút loa trên header (`SoundToggle`) tắt/bật tiếng. Lựa chọn được nhớ trong `localStorage` với khoá `winkuri:sound`.
- Mỗi tiếng có thời gian chờ riêng và tối đa 14 tiếng cùng lúc, để đống mặt va nhau không thành tiếng ồn. Tab đang ẩn thì không kêu.
- `SoundFx` (`src/components/site/sound.tsx`) gắn một lần ở layout và cho mọi nút một tiếng mặc định:
  - Công tắc kêu `on` / `off`, nút mở rộng kêu `open` / `close`, nút và liên kết còn lại kêu `tap`.
  - `data-sfx="ding"` (hay tên tiếng khác) trên nút hoặc cha của nó: phát tiếng đó.
  - `data-sfx="none"`: im, dành cho thành phần tự phát tiếng của mình.
- Phát tiếng trong mã: `play("pop", { vol: 0.8, pitch: 1.1 })` từ `@/lib/sfx`. Danh sách tên tiếng nằm ở kiểu `Sfx`.

## Link GitHub

Mọi link GitHub trên website lấy từ `src/lib/links.ts`:

| Hằng | Trỏ tới | Dùng ở |
| --- | --- | --- |
| `GITHUB` | trang repo | nút GitHub trên header, footer, "Theo dõi trên GitHub" ở Premium |
| `GITHUB_ISSUES` | `/issues` | "Báo lỗi" ở footer, "Thảo luận" ở Docs |
| `GITHUB_NEW_ISSUE` | `/issues/new` | "Mở một issue" ở phần hỏi đáp Premium |
| `GITHUB_CHANGELOG` | `/commits/main` | "Nhật ký thay đổi" ở footer và Docs |
| `githubSource(path)` | một tệp trên nhánh `main` | "Sửa trang này trên GitHub" ở Docs |

Đổi repo thì chỉ cần sửa `GITHUB` trong tệp này. Repo phải để Public thì khách mới mở được các link này.

## Trang Premium

Giá, quyền lợi và chính sách trên trang Premium **vẫn là bản tạm, chưa chốt**. Mọi số liệu nằm trong `src/components/pages/premium/data.ts`:

| Hằng | Ý nghĩa |
| --- | --- |
| `PRICES` | Giá gói 1 năm và trọn đời theo VND và USD. Bản tiếng Việt hiện VND, bản tiếng Anh hiện USD; người xem đổi được bằng nút chọn tiền tệ |
| `CHECKOUT` | Link trang thanh toán của từng gói. Còn `null` thì nút mua hiện "Sắp mở bán" thay vì một nút không làm gì |
| `ON_SALE` | Tự tính: `true` khi có ít nhất một gói đã có link thanh toán |
| `POLICY_FINAL` | `false` thì trang ghi rõ chính sách hoàn tiền, cập nhật… là dự kiến. Đổi thành `true` khi đã chốt |
| `FOLLOW_URL` | Nơi theo dõi ngày mở bán khi chưa có thanh toán (đang là repo GitHub) |

Lệnh `npm i winkuri` hiện trên website là tên gói dự kiến; gói **chưa được đăng lên npm**.

## Thêm một trang mới

Ví dụ thêm trang "Blog" ở `/blog` và `/vi/blog`:

1. **Khai báo đường dẫn** trong `src/i18n/index.ts`: thêm `"blog"` vào kiểu `Route` và `blog: "/blog"` vào `ROUTES`.
2. **Viết nội dung** ở `src/components/pages/blog/index.tsx`:

   ```tsx
   import { makeT, type Lang } from "@/i18n";

   export function BlogPage({ lang }: { lang: Lang }) {
     const t = makeT(lang);
     return <section className="mx-auto max-w-[1236px] px-7 py-16"><h1>{t("Nhật ký", "Blog")}</h1></section>;
   }
   ```

3. **Tạo trang** ở `src/app/[lang]/blog/page.tsx`, theo mẫu các trang khác:

   ```tsx
   import type { Metadata } from "next";
   import { PageShell } from "@/components/site/page-shell";
   import { BlogPage } from "@/components/pages/blog";
   import { alternatesFor, type Lang } from "@/i18n";

   export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
     const { lang } = await params;
     return { title: lang === "en" ? "Blog" : "Nhật ký", alternates: alternatesFor(lang, "blog") };
   }

   export default async function Page({ params }: PageProps<"/[lang]/blog">) {
     const lang = (await params).lang as Lang;
     return (
       <PageShell lang={lang} active="blog">
         <BlogPage lang={lang} />
       </PageShell>
     );
   }
   ```

4. **Thêm vào menu** (nếu cần): thêm `["Nhật ký", "blog"]` vào `NAV` trong `src/components/site/header.tsx`, và thêm bản dịch "Nhật ký" → "Blog" vào `D` trong `en.json`.
5. Chạy `npm run build`, kiểm tra cả `/blog` lẫn `/vi/blog`.

## Deploy

Website deploy lên Vercel, project `winkuri`, đã nối với repo GitHub này:

- **Push lên nhánh `main`** → Vercel tự build và đưa lên production (https://winkuri.vercel.app), thường mất dưới một phút.
- Push lên nhánh khác → Vercel tạo bản preview với một đường dẫn riêng, không ảnh hưởng production.

Quy trình thường dùng:

```bash
npm run build          # chắc chắn build qua trên máy
git add -A
git commit -m "..."
git push origin main   # Vercel tự deploy
```

Xem trạng thái deploy bằng Vercel CLI (cần `vercel login` và `vercel link` một lần):

```bash
vercel ls winkuri
```

Deploy thẳng từ máy mà không qua GitHub (ít dùng):

```bash
vercel --prod
```

Không có biến môi trường nào phải đặt trên Vercel. Tệp `.env*` và thư mục `.vercel` đã nằm trong `.gitignore`, đừng commit chúng.

## Lưu ý khi sửa mã

- **Đây là Next.js 16**, có nhiều thay đổi so với các bản trước: middleware đổi tên thành `proxy.ts`, `params` là Promise (`await params`), có sẵn kiểu `PageProps<"/[lang]/...">` và `LayoutProps`, và `cacheComponents` đang bật trong `next.config.ts`. Khi không chắc một API, đọc tài liệu đi kèm trong `node_modules/next/dist/docs/` thay vì dựa vào trí nhớ về Next.js cũ.
- Thêm thành phần shadcn bằng `npx shadcn@latest add <tên>`; tệp sẽ vào `src/components/ui`.
- Gộp class Tailwind có điều kiện bằng `cn()` từ `@/lib/utils`.
- Đường dẫn import dùng alias `@/` cho thư mục `src/` (vd. `@/components/site/header`).
- Chú thích trong mã viết bằng tiếng Việt; giữ thói quen đó cho nhất quán.
- Website có chú ý trợ năng: link "Bỏ qua tới nội dung", `aria-current` trên menu, ảnh trang trí để `alt=""`, tôn trọng `prefers-reduced-motion`. Giữ những điều này khi thêm phần mới.
- Footer ghi "mã nguồn mở, giấy phép MIT", nhưng repo **chưa có tệp `LICENSE`**. Nếu mở repo ra công khai, nên thêm tệp này cho khớp.
- Thư viện gương mặt sống (mã của gói `winkuri`) và trang demo Vite cũ nằm ở dự án gốc bên ngoài repo này, không nằm ở đây.
