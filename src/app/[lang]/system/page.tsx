import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { SystemPage } from "@/components/pages/system";
import { alternatesFor, type Lang } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/system">): Promise<Metadata> {
  const { lang } = await params;
  // Trang đang ẩn: không có trên menu và không cho công cụ tìm kiếm lập chỉ mục.
  return { title: lang === "en" ? "Design system" : "Hệ thiết kế", alternates: alternatesFor(lang, "system"), robots: { index: false, follow: false } };
}

export default async function Page({ params }: PageProps<"/[lang]/system">) {
  const lang = (await params).lang as Lang;
  return (
    <PageShell lang={lang} active="system">
      <SystemPage lang={lang} />
    </PageShell>
  );
}
