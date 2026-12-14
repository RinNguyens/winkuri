"use client";
import { useParams } from "next/navigation";

/** Chọn một trong hai bản đã dựng sẵn theo tham số [lang] của đường dẫn. */
export function ByLang({ vi, en }: { vi: React.ReactNode; en: React.ReactNode }) {
  const { lang } = useParams<{ lang?: string }>();
  return <>{lang === "en" ? en : vi}</>;
}
