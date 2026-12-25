import type { Metadata } from "next";
import type { ReactNode } from "react";
import { content, interfaceCopy, localeLabels, locales, media, type Locale } from "../content";
import { newsPath, type Story } from "./catalog";
import "./news.css";

export function newsMetadata(locale: Locale, story?: Story): Metadata {
  const title = (story?.title ?? interfaceCopy[locale].news) + " | Ash Arms II";
  const description = story?.summary ?? content[locale].hero.description;
  const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || (process.env.NEXT_PUBLIC_BASE_PATH === "/ash-arms2-official-site" ? "https://capricornray.github.io" : "");
  const images = [origin + media(story?.cover ?? "hero.jpg")];
  return {
    title, description,
    openGraph: { title, description, images, type: story ? "article" : "website" },
    twitter: { title, description, images, card: "summary_large_image" },
  };
}

type Props = {
  locale: Locale;
  slug?: string;
  languages?: readonly Locale[];
  children: ReactNode;
};

export function NewsShell({ locale, slug, languages = locales, children }: Props) {
  const ui = interfaceCopy[locale];
  const home = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/home/?lang=" + locale;
  return <div className="official site-shell newsroom" lang={locale === "zh" ? "zh-CN" : locale}>
    <header className="news-bar">
      <a className="mast-brand" href={home} aria-label="Ash Arms II"><img src={media("logo.png")} alt="Ash Arms II" /></a>
      <nav aria-label={ui.menu}>
        <a href={home}>{ui.home}</a><i aria-hidden="true">/</i>
        <a href={newsPath(locale)} aria-current={slug ? "location" : "page"}>{ui.news}</a>
      </nav>
      {languages.length > 1 && <details className="news-language">
        <summary aria-label={ui.language}>{locale.toUpperCase()} ⌄</summary>
        <div>{languages.map(l => <a key={l} hrefLang={l} lang={l} aria-current={l === locale ? "page" : undefined}
          href={newsPath(l, slug)}>{localeLabels[l]}</a>)}</div>
      </details>}
    </header>
    <main>{children}</main>
    <footer className="news-foot"><a href={home + "#news"}>← {ui.home}</a><small>{content[locale].footer.rights}</small></footer>
  </div>;
}
