import Home from "../home-client";
import { locales, type Locale } from "../content";
import { articles } from "../news/articles";
import { homeLimit, storiesFor, type Story } from "../news/catalog";

export const dynamic = "force-static";

export default function HomePage() {
  // Keep full articles and older entries off the homepage, including in the RSC payload.
  const news = {} as Record<Locale, Story[]>;
  for (const locale of locales) {
    const counts = new Map<string, number>();
    news[locale] = storiesFor(articles, locale).filter(story => {
      const count = (counts.get(story.category) ?? 0) + 1;
      counts.set(story.category, count);
      return count <= homeLimit;
    });
  }
  return <Home news={news} />;
}
