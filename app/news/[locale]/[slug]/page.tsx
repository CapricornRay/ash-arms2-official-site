import { notFound } from "next/navigation";
import { content, interfaceCopy, locales, media, siteLinks, steamWishlistOpen, type Locale } from "../../../content";
import { articles } from "../../articles";
import { Byline } from "../../byline";
import { newsLabels, newsPath, storiesFor, type NewsBlock } from "../../catalog";
import { Share } from "../../share";
import { NewsShell, newsMetadata } from "../../shell";

type Params = { locale: Locale; slug: string };
type Props = { params: Promise<Params> };

export function generateStaticParams({ params }: { params: Pick<Params, "locale"> }) {
  return storiesFor(articles, params.locale).map(({ slug }) => ({ slug }));
}

function resolveArticle({ locale, slug }: Params) {
  if (!locales.includes(locale)) notFound();
  const article = articles.find(item => item.slug === slug);
  const edition = article?.editions[locale];
  if (!article || !edition) notFound();
  const story = storiesFor([article], locale)[0];
  const source = locale === "zh" ? article.sources?.bilibili : article.sources?.x;
  return { locale, slug, story, edition, source, languages: locales.filter(l => article.editions[l]) };
}

export async function generateMetadata({ params }: Props) {
  const { locale, story } = resolveArticle(await params);
  return newsMetadata(locale, story);
}

function Block({ block }: { block: NewsBlock }) {
  if (typeof block === "string") return <p>{block}</p>;
  if ("heading" in block) return <h2>{block.heading}</h2>;
  if ("gallery" in block) return <details className="story-gallery">
    <summary>{block.caption}</summary>
    {block.gallery.map((image, i) => <a key={image} href={media(image)} target="_blank" rel="noreferrer">
      <img src={media(image)} loading="lazy" alt={`${block.caption} · ${i + 1} / ${block.gallery.length}`} />
    </a>)}
  </details>;
  if ("href" in block) return <p><a href={block.href} target="_blank" rel="noreferrer">{block.label} ↗</a></p>;
  return <figure className="story-figure">
    {"image" in block
      ? <a href={media(block.image)} target="_blank" rel="noreferrer">
          <img src={media(block.image)} alt={block.caption} loading="lazy" />
        </a>
      : <video src={media(block.video)} poster={media(block.poster)} controls playsInline preload="none" aria-label={block.caption} />}
    <figcaption>{block.caption}</figcaption>
  </figure>;
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug, story, edition, source, languages } = resolveArticle(await params);
  const ui = interfaceCopy[locale];
  return <NewsShell locale={locale} slug={slug} languages={languages}>
    <article className="dispatch">
      <header className="dispatch-hero">
        <img src={media(story.cover)} alt="" fetchPriority="high" />
        <div>
          <Byline story={story} locale={locale} />
          <h1>{story.title}</h1>
        </div>
      </header>
      <div className="dispatch-body">
        <p className="dispatch-lead">{story.summary}</p>
        {edition.body.map((block, i) => <Block key={i} block={block} />)}
        {edition.action === "apply" && locale === "zh" && siteLinks.questionnaire &&
          <a className="primary-action" href={siteLinks.questionnaire} hrefLang="zh-CN" target="_blank" rel="noreferrer">{ui.apply} <span>↗</span></a>}
        {steamWishlistOpen && edition.action === "steam" &&
          <a className="primary-action" href={siteLinks.steam} target="_blank" rel="noreferrer">{content[locale].hero.primary} <span>↗</span></a>}
        {source && <p className="dispatch-source">
          <a href={source} target="_blank" rel="noreferrer">{newsLabels[locale].source} ↗</a>
        </p>}
        <div className="dispatch-tools">
          <a href={newsPath(locale)}>← {newsLabels[locale].list}</a><Share locale={locale} />
        </div>
      </div>
    </article>
  </NewsShell>;
}
