import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { StylesPage } from "@/components/pages/styles";
import { alternatesFor, type Lang } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/styles">): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "en" ? "Styles" : "Phong cách", alternates: alternatesFor(lang, "styles") };
}

export default async function Page({ params }: PageProps<"/[lang]/styles">) {
  const lang = (await params).lang as Lang;
  return (
    <PageShell lang={lang} active="styles">
      <StylesPage lang={lang} />
    </PageShell>
  );
}
