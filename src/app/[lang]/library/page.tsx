import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { LibraryPage } from "@/components/pages/library";
import { alternatesFor, type Lang } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/library">): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "en" ? "Library" : "Thư viện", alternates: alternatesFor(lang, "library") };
}

export default async function Page({ params }: PageProps<"/[lang]/library">) {
  const lang = (await params).lang as Lang;
  return (
    <PageShell lang={lang} active="library">
      <LibraryPage lang={lang} />
    </PageShell>
  );
}
