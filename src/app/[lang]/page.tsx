import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { HomePage } from "@/components/pages/home";
import { alternatesFor, type Lang } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return { title: { absolute: lang === "en" ? "Winkuri · Home" : "Winkuri · Trang chủ" }, alternates: alternatesFor(lang, "home") };
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Lang;
  return (
    <PageShell lang={lang} active="home">
      <HomePage lang={lang} />
    </PageShell>
  );
}
