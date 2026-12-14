import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { PremiumPage } from "@/components/pages/premium";
import { alternatesFor, type Lang } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/premium">): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: "Premium",
    alternates: alternatesFor(lang, "premium"),
    description: lang === "en"
      ? "Winkuri Premium: 174 hand-drawn characters, animated export and every new pack. Pay yearly or once for life."
      : "Winkuri Premium: 174 nhân vật vẽ tay, xuất ảnh động và mọi bộ mới. Trả theo năm hoặc một lần trọn đời.",
  };
}

export default async function Page({ params }: PageProps<"/[lang]/premium">) {
  const lang = (await params).lang as Lang;
  return (
    <PageShell lang={lang} active="premium">
      <PremiumPage lang={lang} />
    </PageShell>
  );
}
