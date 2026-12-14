import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { PeoplePage } from "@/components/pages/people";
import { alternatesFor, type Lang } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/people">): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "en" ? "People" : "Mọi người", alternates: alternatesFor(lang, "people") };
}

export default async function Page({ params }: PageProps<"/[lang]/people">) {
  const lang = (await params).lang as Lang;
  return (
    <PageShell lang={lang} active="people">
      <PeoplePage lang={lang} />
    </PageShell>
  );
}
