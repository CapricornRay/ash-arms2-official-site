"use client";

import { useState } from "react";
import { newsPath } from "../news/catalog";
import { Arrow } from "./elements";

export const categories = ["NEWS", "GALLERY", "GOODS", "PRODUCTS"] as const;
export type Notice = { category: typeof categories[number]; date: string; title: string; href: string };

export function News({ items, filter = false }: { items: Notice[]; filter?: boolean }) {
  const [category, setCategory] = useState<string>("ALL");
  const displayed = items.filter(item => category === "ALL" || item.category === category);
  return <div className="ec-news">
    {filter && <div className="ec-filter" role="group" aria-label="カテゴリー">
      {["ALL", ...categories].map(name => <button type="button" key={name}
        aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>)}
    </div>}
    <div aria-live="polite">
      {displayed.map(({ date, title, href, category }) => <a key={date + title} className="ec-notice" href={href}>
        <time dateTime={date.replaceAll(".", "-")}>{date}</time>
        <span className="ec-tag" data-tag={category}>{category}</span>
        <span>{title}</span>
        <Arrow direction={href.startsWith(newsPath("ja")) ? "out" : "right"} />
      </a>)}
      {!displayed.length && <p className="ec-empty">現在、このカテゴリーのお知らせはありません。</p>}
    </div>
  </div>;
}
