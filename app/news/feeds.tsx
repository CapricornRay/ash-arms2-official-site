"use client";

import { useEffect, useRef, useState } from "react";
import { interfaceCopy, media, type Locale } from "../content";
import { homeLimit, newsLabels, newsPath, pageOf, type Story } from "./catalog";
import { Byline } from "./byline";

type FeedProps = { stories: Story[]; locale: Locale };
type FilterProps = FeedProps & { active: string | null; select: (category: string | null) => void };

function Filters({ stories, locale, active, select }: FilterProps) {
  const ui = interfaceCopy[locale];
  const categories = Array.from(new Set(stories.map(s => s.category)));
  return <div className="filters" role="group" aria-label={ui.news}>
    <button type="button" aria-pressed={!active} onClick={() => select(null)}>{ui.latest}</button>
    {categories.map(key => <button key={key} type="button" aria-pressed={key === active}
      onClick={() => select(key)}>{newsLabels[locale][key]}</button>)}
  </div>;
}

export function NewsFeed({ stories, locale }: FeedProps) {
  const [active, setActive] = useState<string | null>(null);
  const [selected, setSelected] = useState("");
  const rows = stories.filter(s => !active || s.category === active).slice(0, homeLimit);
  const current = rows.find(s => s.slug === selected) ?? rows[0];
  if (!current) return <p>{newsLabels[locale].empty}</p>;
  return <>
    <div>
      <Filters stories={stories} locale={locale} active={active} select={key => {
        setActive(key);
        setSelected("");
      }} />
      <div className="story-list">{rows.map(story =>
        <a key={story.slug} href={newsPath(locale, story.slug)}
          className={story === current ? "is-current" : ""}
          onMouseEnter={() => setSelected(story.slug)} onFocus={() => setSelected(story.slug)}>
          <Byline story={story} locale={locale} /><strong>{story.title}</strong>
        </a>)}</div>
      <a className="text-action" href={newsPath(locale)}>{interfaceCopy[locale].more} <b>↗</b></a>
    </div>
    <a className="news-cover frame" href={newsPath(locale, current.slug)} aria-label={current.title}>
      <img key={current.slug} src={media(current.cover)} alt="" loading="lazy" />
      <span className="cover-caption">{current.title}<b>↗</b></span>
    </a>
  </>;
}

export function Archive({ stories, locale }: FeedProps) {
  const [search, setSearch] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const ui = interfaceCopy[locale];
  const params = new URLSearchParams(search);
  const { active, items, page, pages } = pageOf(stories, params.get("category"), Number(params.get("page")));
  useEffect(() => {
    const read = () => setSearch(location.search);
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  function change(category: string | null, to: number) {
    const url = new URL(location.href);
    if (category) url.searchParams.set("category", category);
    else url.searchParams.delete("category");
    if (to > 1) url.searchParams.set("page", String(to));
    else url.searchParams.delete("page");
    if (url.search === location.search) return;
    history.pushState(null, "", url);
    setSearch(url.search);
    if (to !== page) {
      top.current?.focus({ preventScroll: true });
      top.current?.scrollIntoView({ block: "start" });
    }
  }
  return <div className="archive-feed" ref={top} tabIndex={-1}>
    <Filters stories={stories} locale={locale} active={active} select={key => change(key, 1)} />
    <div aria-live="polite" className="archive-rows">
      {items.map(story => <a key={story.slug} className="archive-row" href={newsPath(locale, story.slug)}>
        <span className="frame"><img src={media(story.cover)} alt="" loading="lazy" /></span>
        <div><Byline locale={locale} story={story} />
          <h2>{story.title}</h2>
          <p>{story.summary}</p>
        </div>
        <span aria-hidden="true" className="archive-arrow">↗</span>
      </a>)}
      {!items.length && <p>{newsLabels[locale].empty}</p>}
    </div>
    {pages > 1 && <nav className="pager" aria-label={newsLabels[locale].list}>
      <button className="icon-button" disabled={page === 1} aria-label={ui.prev} onClick={() => change(active, page-1)}>←</button>
      <span aria-live="polite">{page} / {pages}</span>
      <button className="icon-button" disabled={page === pages} aria-label={ui.next} onClick={() => change(active, page+1)}>→</button>
    </nav>}
  </div>;
}
