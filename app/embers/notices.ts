import { content } from "../content";
import { game } from "./data";
import type { Notice } from "./news-list";

// Reuse published dates and titles from the Japanese edition of the game site.
export const notices: Notice[] = content.ja.news.items.map(item => ({
  category: item.tag === "重要" ? "PRODUCTS" : "NEWS",
  title: item.title,
  date: item.date,
  href: game + (item.tag === "映像" ? "#media" : "#news"),
}));
