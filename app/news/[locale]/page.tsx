import { notFound } from "next/navigation";
import { interfaceCopy, locales, media, type Locale } from "../../content";
import { articles } from "../articles";
import { storiesFor } from "../catalog";
import { Archive } from "../feeds";
import { NewsShell, newsMetadata } from "../shell";

type Props = { params: Promise<{ locale: Locale }> };

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  return newsMetadata(locale);
}

export default async function NewsIndex({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  return <NewsShell locale={locale}>
    <img className="archive-sky" alt="" src={media("section-kv-1.webp")} />
    <div className="archive-wrap">
      <header className="chapter-heading">
        <span lang="en">{locale === "en" ? "ASH ARMS II" : "NEWS"}</span>
        <h1>{interfaceCopy[locale].news}</h1><i />
      </header>
      <Archive stories={storiesFor(articles, locale)} locale={locale} />
    </div>
  </NewsShell>;
}
