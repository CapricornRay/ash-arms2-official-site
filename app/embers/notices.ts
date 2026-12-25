import { articles } from "../news/articles";
import { newsPath } from "../news/catalog";
import type { Notice } from "./news-list";

// Corporate notices are opt-in and chronological, independent of game-site pins.
export const notices: Notice[] = articles.flatMap(({ slug, date, corporate, editions }) =>
  corporate && editions.ja ? [{
    category: corporate, date: date.replaceAll("-", "."), title: editions.ja.title,
    href: newsPath("ja", slug),
  }] : []
).sort((a, b) => b.date.localeCompare(a.date));
