# Website Winkuri

Website winkuri.com, dựng bằng Next.js 16 (App Router), Tailwind CSS 4 và shadcn/ui, theo bản thiết kế trên canvas "Winkuri web design".

```bash
cd web
npm install
npm run dev -- --port 3100
```

Mở http://localhost:3100 (tiếng Việt) và http://localhost:3100/en (tiếng Anh).

## Trang

| Đường dẫn | Trang | Mã |
| --- | --- | --- |
| `/` | Trang chủ | `src/components/pages/home` |
| `/library` | Thư viện | `src/components/pages/library` |
| `/people` | Mọi người | `src/components/pages/people` |
| `/anime` | Anime | `src/components/pages/anime` |
| `/chibi` | Chibi | `src/components/pages/chibi` |
| `/styles` | Phong cách | `src/components/pages/styles` |
| `/docs` | Tài liệu | `src/components/pages/docs` |
| `/system` | Hệ thiết kế | `src/components/pages/system` |
| `/premium` | Premium (gói 1 năm và trọn đời) | `src/components/pages/premium` |

Bản tiếng Anh nằm dưới `/en` (vd. `/en/library`).

## Cách tổ chức

- **Hai ngôn ngữ.** Mọi trang nằm dưới `src/app/[lang]`. `src/proxy.ts` viết lại đường dẫn không tiền tố thành `/vi/...`, nên tiếng Việt có địa chỉ gọn. Trong mã, chữ viết bằng tiếng Việt và bọc bằng `t()` (`makeT(lang)` trong `src/i18n`); bản tiếng Anh lấy từ `src/i18n/en.json`, hoặc từ tham số thứ hai `t("…", "…")`.
- **Sáng và tối.** `next-themes` đặt lớp `dark` trên `<html>`, mặc định theo hệ thống. Bảng màu nằm trong `src/app/globals.css` (biến `--w-*`), nối vào Tailwind thành `bg-surf`, `text-ink2`, `bg-brand`… và vào biến của shadcn (`--background`, `--primary`…).
- **Font.** Baloo 2 cho tiêu đề (`font-display`), Nunito cho chữ (`font-sans`), JetBrains Mono cho mã (`font-mono`), tải qua `next/font` có bộ chữ tiếng Việt.
- **Gương mặt.** Ảnh SVG trong `public/faces/` là đúng những ảnh dùng trên canvas; `face("/_blob/<id>")` trong `src/lib/faces.ts` đổi mã ảnh của bản thiết kế thành đường dẫn. `PointerEyes` (`src/components/site/pointer-eyes.tsx`) cho con ngươi `.pk-pupil` nhìn theo con trỏ.
- **Khung chung.** Header, footer, nút đổi giao diện, viên `npm i winkuri` nằm trong `src/components/site`. Thành phần shadcn nằm trong `src/components/ui`.

Thư viện gương mặt sống (`../src/pachi`) và trang demo Vite cũ ở thư mục gốc vẫn giữ nguyên.
