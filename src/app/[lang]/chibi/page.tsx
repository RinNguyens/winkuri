import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { ChibiPage } from "@/components/pages/chibi";
import { alternatesFor, type Lang } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/chibi">): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "en" ? "Chibi" : "Chibi", alternates: alternatesFor(lang, "chibi") };
}

export default async function Page({ params }: PageProps<"/[lang]/chibi">) {
  const lang = (await params).lang as Lang;
  return (
    <PageShell lang={lang} active="chibi">
      <ChibiPage lang={lang} />
    </PageShell>
  );
}
