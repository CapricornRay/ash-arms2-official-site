"use client";

import { useEffect, useMemo, useState } from "react";
import { content, localeLabels, locales, socialLinks, type Locale } from "./content";

const STEAM_URL = "https://store.steampowered.com/app/4483300/";
const sectionIds = ["home", "news", "game", "archive", "media", "community"];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>("zh");
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [archiveTab, setArchiveTab] = useState(0);
  const [headerSolid, setHeaderSolid] = useState(false);
  const copy = useMemo(() => content[locale], [locale]);

  useEffect(() => {
    const stored = window.localStorage.getItem("asharms-locale") as Locale | null;
    if (stored && locales.includes(stored)) setLocale(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : locale;
    window.localStorage.setItem("asharms-locale", locale);
    setArchiveTab(0);
  }, [locale]);

  useEffect(() => {
    const onScroll = () => setHeaderSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reduced) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [locale]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setLanguageOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const switchLocale = (next: Locale) => {
    setLocale(next);
    setLanguageOpen(false);
    setMenuOpen(false);
  };

  return (
    <main className={`site-shell locale-${locale}`}>
      <header className={`site-header ${headerSolid ? "is-solid" : ""}`}>
        <a className="wordmark" href="#home" aria-label="Ash Arms II home">
          <strong>ASH ARMS II</strong>
          <span>THE DARKSIDE OF THE MOON</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {copy.nav.map((label, index) => (
            <a key={sectionIds[index]} href={`#${sectionIds[index]}`}>
              <span>0{index + 1}</span>{label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="language-control">
            <button
              className="language-trigger"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={languageOpen}
              onClick={() => setLanguageOpen((open) => !open)}
            >
              {locale.toUpperCase()} <span aria-hidden="true">⌄</span>
            </button>
            {languageOpen && (
              <div className="language-menu" role="listbox" aria-label="Language">
                {locales.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="option"
                    aria-selected={item === locale}
                    className={item === locale ? "is-active" : ""}
                    onClick={() => switchLocale(item)}
                  >
                    <span>{item.toUpperCase()}</span>{localeLabels[item]}
                  </button>
                ))}
              </div>
            )}
          </div>
          <a className="header-cta" href={STEAM_URL} target="_blank" rel="noreferrer">
            Steam <Arrow />
          </a>
          <button
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <nav>
          {copy.nav.map((label, index) => (
            <a key={sectionIds[index]} href={`#${sectionIds[index]}`} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}</span>{label}
            </a>
          ))}
        </nav>
        <div className="mobile-languages">
          {locales.map((item) => (
            <button key={item} className={item === locale ? "is-active" : ""} onClick={() => switchLocale(item)}>
              {item.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <section className="hero" id="home">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-scan" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow hero-intro">{copy.hero.eyebrow}</p>
          <img className="hero-logo" src="/media/logo.png" alt="Ash Arms II: The Darkside of the Moon" />
          <h1>{copy.hero.title}</h1>
          <p className="hero-description">{copy.hero.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={STEAM_URL} target="_blank" rel="noreferrer">
              {copy.hero.primary}<Arrow />
            </a>
            <a className="button button-ghost" href="#media">
              <span className="play-dot" aria-hidden="true">▶</span>{copy.hero.secondary}
            </a>
          </div>
        </div>

        <div className="mission-panel" aria-label="Release information">
          <div>
            <span>{copy.hero.platform}</span>
            <strong>{copy.hero.platformValue}</strong>
          </div>
          <div>
            <span>{copy.hero.state}</span>
            <strong className="status-live"><i />{copy.hero.stateValue}</strong>
          </div>
        </div>
        <a className="scroll-cue" href="#news"><i />{copy.hero.scroll}</a>
      </section>

      <section className="section news-section" id="news">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow">{copy.news.overline}</p><h2>{copy.news.title}</h2></div>
          <p>{copy.news.description}</p>
        </div>
        <div className="news-grid">
          {copy.news.items.map((item, index) => (
            <article className="news-card" data-reveal style={{ "--delay": `${index * 90}ms` } as React.CSSProperties} key={item.title}>
              <div className="news-meta"><span>{item.tag}</span><time>{item.date}</time></div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section game-section" id="game">
        <div className="section-heading light" data-reveal>
          <div><p className="eyebrow">{copy.game.overline}</p><h2>{copy.game.title}</h2></div>
          <p>{copy.game.description}</p>
        </div>
        <div className="feature-grid">
          {copy.game.features.map((feature, index) => (
            <article
              className={`feature-card feature-${index + 1}`}
              data-reveal
              style={{ "--delay": `${index * 80}ms` } as React.CSSProperties}
              key={feature.code}
            >
              <img src={feature.image} alt="" />
              <div className="feature-overlay" />
              <div className="feature-copy">
                <span>{feature.code}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="archive-section" id="archive">
        <div className="archive-visual" aria-hidden="true" />
        <div className="archive-copy" data-reveal>
          <p className="eyebrow">{copy.archive.overline}</p>
          <h2>{copy.archive.title}</h2>
          <blockquote>{copy.archive.quote}</blockquote>
          <p className="archive-description">{copy.archive.description}</p>
          <div className="archive-tabs" role="tablist">
            {copy.archive.tabs.map((tab, index) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={archiveTab === index}
                className={archiveTab === index ? "is-active" : ""}
                onClick={() => setArchiveTab(index)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="archive-stats">
            {copy.archive.stats.map((stat) => (
              <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>
            ))}
          </div>
        </div>
        <div className="archive-index" aria-hidden="true">0{archiveTab + 1}</div>
      </section>

      <section className="section media-section" id="media">
        <div className="section-heading light" data-reveal>
          <div><p className="eyebrow">{copy.media.overline}</p><h2>{copy.media.title}</h2></div>
          <p>{copy.media.description}</p>
        </div>
        <div className="media-grid">
          {copy.media.items.map((item, index) => (
            <article className={`media-card media-${index + 1}`} data-reveal key={item.title}>
              <img src={item.image} alt="" />
              <div className="media-shade" />
              <div className="media-badge"><span className="play-dot">▶</span>{copy.media.play}</div>
              <div className="media-copy"><span>{item.code}</span><h3>{item.title}</h3><p>{item.meta}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section community-section" id="community">
        <div className="community-heading" data-reveal>
          <p className="eyebrow">{copy.community.overline}</p>
          <h2>{copy.community.title}</h2>
          <p>{copy.community.description}</p>
        </div>
        <div className="social-grid">
          {socialLinks.map((social, index) => (
            <a
              className={`social-card social-${social.key}`}
              data-reveal
              style={{ "--delay": `${index * 70}ms` } as React.CSSProperties}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              key={social.key}
            >
              <span className="social-mark">{social.key === "youtube" ? "YT" : social.key === "bilibili" ? "B" : social.key === "weibo" ? "WB" : social.key === "rednote" ? "RED" : "X"}</span>
              <div><strong>{social.label}</strong><small>{social.handle}</small></div>
              <span className="social-follow">{copy.community.follow} <Arrow /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="steam-section">
        <div className="steam-art" aria-hidden="true" />
        <div className="steam-copy" data-reveal>
          <p className="eyebrow">{copy.steam.overline}</p>
          <h2>{copy.steam.title}</h2>
          <p>{copy.steam.description}</p>
          <a className="button button-primary" href={STEAM_URL} target="_blank" rel="noreferrer">
            {copy.steam.action}<Arrow />
          </a>
          <small>{copy.steam.note}</small>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand"><strong>ASH ARMS II</strong><span>THE DARKSIDE OF THE MOON</span><p>{copy.footer.summary}</p></div>
        <div className="footer-socials">
          {socialLinks.map((social) => <a href={social.href} target="_blank" rel="noreferrer" key={social.key}>{social.label}</a>)}
        </div>
        <div className="footer-links">
          {copy.footer.links.map((link) => <span key={link}>{link}</span>)}
        </div>
        <div className="footer-bottom">
          <span>{copy.footer.rights}</span>
          <button type="button" onClick={() => setLanguageOpen(true)}>{copy.footer.language}: {localeLabels[locale]}</button>
        </div>
      </footer>
    </main>
  );
}
