import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { AnimePage } from "@/components/pages/anime";
import type { Lang } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/anime">): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "en" ? "Anime" : "Anime" };
}

export default async function Page({ params }: PageProps<"/[lang]/anime">) {
  const lang = (await params).lang as Lang;
  return (
    <PageShell lang={lang} active="anime">
      <AnimePage lang={lang} />
    </PageShell>
  );
}
