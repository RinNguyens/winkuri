import { notFound } from "next/navigation";

// Trang này chỉ để báo 404, không có giao diện riêng nên bỏ qua kiểm tra điều hướng tức thì.
export const instant = false;

// Mọi đường dẫn không có trang (vd. /abc, /en/abc) rơi vào đây và hiện app/[lang]/not-found.tsx với mã 404.
export default function Missing() {
  notFound();
}
