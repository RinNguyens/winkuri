import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { DocsPage } from "@/components/pages/docs";
import { alternatesFor, type Lang } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/docs">): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "en" ? "Docs" : "Tài liệu", alternates: alternatesFor(lang, "docs") };
}

export default async function Page({ params }: PageProps<"/[lang]/docs">) {
  const lang = (await params).lang as Lang;
  return (
    <PageShell lang={lang} active="docs">
      <DocsPage lang={lang} />
    </PageShell>
  );
}
