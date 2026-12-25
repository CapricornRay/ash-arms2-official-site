"use client";

import { useEffect, useRef, useState } from "react";
import { content, interfaceCopy, media, localeLabels, locales, siteLinks, socialLinks, steamWishlistOpen, type Locale } from "./content";
import Showcase, { AmbientVideo, Overlay } from "./showcase";
import type { Story } from "./news/catalog";

const navigation = [
  ["home", "home", "HOME"], ["news", "news", "NEWS"], ["world", "world", "WORLD"],
  ["dolls", "dolls", "DOLLS"], ["media", "films", "FILMS"],
] as const;
const heroAsset = (file: string) => media("home-hero/" + file + ".png");

function HeroArtwork({ asset, className = "" }: { asset: string; className?: string }) {
  return <span className={"hero-swap " + className} aria-hidden="true">
    <img className="hero-swap-base" src={heroAsset(asset)} alt="" />
    <img className="hero-swap-hover" src={heroAsset(asset + "-hover")} alt="" />
  </span>;
}

export default function Home({ news }: { news: Record<Locale, Story[]> }) {
  const [locale, setLocale] = useState<Locale>("zh");
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);
  const [section, setSection] = useState("home");
  const [solid, setSolid] = useState(false);
  const [recruitOpen, setRecruitOpen] = useState(false);
  const [filmOpen, setFilmOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const filmGuard = useRef(false);
  const languageControl = useRef<HTMLDivElement>(null);
  const copy = content[locale];
  const ui = interfaceCopy[locale];
  const useChineseArtwork = locale === "zh";

  useEffect(() => {
    const saved = localStorage.getItem("asharms-locale") as Locale | null;
    const requested = new URLSearchParams(location.search).get("lang") as Locale | null;
    const restoreLocale = requestAnimationFrame(() => {
      if (requested && locales.includes(requested)) setLocale(requested);
      else if (saved && locales.includes(saved)) setLocale(saved);
    });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        observer.unobserve(e.target);
      }
    }, { threshold: 0.08 });
    reveals.forEach(el => observer.observe(el));
    if (reduced.matches) reveals.forEach(el => el.classList.add("is-visible"));
    const track = () => {
      const marker = window.innerHeight * 0.45;
      let current = "home";
      for (const [id] of navigation) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= marker) current = id;
      }
      setSection(current);
      setSolid(window.scrollY > 40);
    };
    const aliases: Record<string,string> = { "#game":"world", "#archive":"world", "#community":"home" };
    const remap = () => { const id = aliases[location.hash]; if (id) document.getElementById(id)?.scrollIntoView(); };
    remap();
    track();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setLanguageOpen(false); setMenuOpen(false); setSocialOpen(false); }
    };
    const dismissLang = (e: PointerEvent) => {
      if (!languageControl.current?.contains(e.target as Node)) setLanguageOpen(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", dismissLang);
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("hashchange", remap);
    return () => {
      cancelAnimationFrame(restoreLocale);
      observer.disconnect();
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", dismissLang);
      window.removeEventListener("scroll", track);
      window.removeEventListener("hashchange", remap);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : locale;
  }, [locale]);

  useEffect(() => {
    const player = audio.current;
    if (!player) return;
    player.volume = 0.45;
    const resume = () => {
      if (musicEnabled && !filmGuard.current && !document.hidden && player.paused) void player.play().catch(() => {});
    };
    const gesture = (e: Event) => {
      if (e.target instanceof Element && e.target.closest("[data-sound-control]")) return;
      resume();
    };
    const visibility = () => { if (document.hidden) player.pause(); else resume(); };
    if (musicEnabled) resume(); else player.pause();
    document.addEventListener("click", gesture);
    document.addEventListener("visibilitychange", visibility);
    return () => { document.removeEventListener("click", gesture); document.removeEventListener("visibilitychange", visibility); };
  }, [musicEnabled]);

  function toggleMusic() {
    const player = audio.current;
    if (!player) return;
    setMusicEnabled(!musicEnabled);
    if (musicEnabled) player.pause();
    else void player.play().catch(() => {});
  }
  function handleFilm(open: boolean) {
    filmGuard.current = open;
    setFilmOpen(open);
    if (open) audio.current?.pause();
    else if (musicEnabled && !document.hidden) void audio.current?.play().catch(() => {});
  }
  function switchLocale(value: Locale) {
    localStorage.setItem("asharms-locale",value);
    setLocale(value); setLanguageOpen(false); setMenuOpen(false);
  }
  const nav = navigation.map(([id,key,en]) => <a key={id} href={"#"+id} aria-current={section===id?"location":undefined} onClick={() => setMenuOpen(false)}>
    <strong>{ui[key]}</strong>{ui[key].toUpperCase()!==en && <small>{en}</small>}</a>);

  return <main className={"official site-shell locale-"+locale}>
    <audio ref={audio} src={media("pv01.mp3")} autoPlay loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <header className={"masthead"+(solid || menuOpen?" solid":"")}>
      <a className="mast-brand" href="#home" aria-label="Ash Arms II"><img src={media("logo.png")} alt="Ash Arms II: The Darkside of the Moon" /></a>
      <nav className="section-nav" aria-label={ui.menu}>{nav}</nav>
      <div className="mast-tools">
        <button data-sound-control type="button" className="sound-control" data-playing={playing} aria-label={ui.music} title={ui.music} aria-pressed={musicEnabled} onClick={toggleMusic} disabled={filmOpen}><i/><i/><i/><i/></button>
        <div className="lang-picker" ref={languageControl}><button aria-label={ui.language} aria-expanded={languageOpen} onClick={() => {setLanguageOpen(!languageOpen);setMenuOpen(false);}}>{locale.toUpperCase()} ⌄</button>
          <div hidden={!languageOpen} className="lang-list">{locales.map(l => <button key={l} aria-pressed={locale===l} onClick={() => switchLocale(l)}><b>{l.toUpperCase()}</b> {localeLabels[l]}</button>)}</div>
        </div>
        <button className="nav-toggle" aria-expanded={menuOpen} aria-label={ui.menu} onClick={() => {setMenuOpen(!menuOpen);setLanguageOpen(false);}}>{menuOpen?"×":"☰"}</button>
      </div>
    </header>
    {menuOpen && <nav className="compact-nav" aria-label={ui.menu}>{nav}</nav>}
    <section id="home" className="landing">
      <AmbientVideo className="landing-film" file="home-loop.mp4" poster="home-poster.jpg" />
      <div className="landing-content">
        <img className="game-logo" src={heroAsset("logo")} width={688} height={444}
          fetchPriority="high" alt="Ash Arms II: The Darkside of the Moon" />
        <div className="landing-copy">
          <h1 className="landing-title">
            <span className={useChineseArtwork ? "hero-text-only" : undefined}>{copy.hero.title}</span>
            {useChineseArtwork && <span className="landing-title-art" aria-hidden="true">
              <img className="landing-title-glow" src={heroAsset("title-glow")} alt="" width={509} height={64} />
              <img src={heroAsset("title")} alt="" width={509} height={64} />
            </span>}
          </h1>
          <p className="platform-tag">{useChineseArtwork ? "可变型3D美少女机娘/TPS联机/共斗PVE" : copy.hero.eyebrow}</p>
          <div className="landing-actions">
            <button className={"landing-cta landing-cta--recruit" + (useChineseArtwork ? " has-art" : "")}
              type="button" onClick={() => setRecruitOpen(true)}>
              <span className={useChineseArtwork ? "hero-text-only" : undefined}>{ui.recruit}</span>
              {useChineseArtwork && <HeroArtwork asset="recruit" />}
            </button>
            {steamWishlistOpen && <a className={"landing-cta landing-cta--steam" + (useChineseArtwork ? " has-art" : "")}
              href={siteLinks.steam} target="_blank" rel="noreferrer">
              <span className={useChineseArtwork ? "hero-text-only" : undefined}>{copy.hero.primary}</span>
              {useChineseArtwork && <HeroArtwork asset="steam" />}
            </a>}
          </div>
        </div>
      </div>
      <aside className={"community-rail" + (socialOpen ? " expanded" : "")} aria-label={ui.social}>
        <button className="rail-toggle" type="button" aria-label={ui.social}
          aria-controls="home-community-links" aria-expanded={socialOpen}
          onClick={() => setSocialOpen(!socialOpen)}>◎</button>
        <div id="home-community-links" className="community-links">
          <img className="community-backplate" src={heroAsset("social-rail")} alt="" width={55} height={383} />
          {socialLinks.map(s => <a key={s.key} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
            <HeroArtwork asset={"social-" + s.key} className="community-icon" />
            <span className="community-tooltip" aria-hidden="true">
              <img className="community-label-frame" src={heroAsset("social-label")} alt="" width={129} height={24} />
              <img className="community-lamp" src={heroAsset("social-lamp")} alt="" width={38} height={53} />
              <span>{s.label}</span>
            </span>
          </a>)}
        </div>
      </aside>
      <a className="downlink" href="#news" aria-label={copy.hero.scroll}>
        <span className="downlink-mouse" aria-hidden="true">
          <img className="downlink-fill" src={heroAsset("mouse-filled")} alt="" width={22} height={38} />
          <img className="downlink-wipe" src={heroAsset("mouse-outline")} alt="" width={22} height={38} />
        </span>
        <img className="downlink-arrow downlink-wipe" src={heroAsset("arrow-down")} alt="" width={9} height={28} />
      </a>
    </section>

    <Showcase stories={news[locale]} locale={locale} setFilmOpen={handleFilm} />
    <footer className="base-footer">
      <div className="studio-marks"><img src={media("embers.png")} alt="Embers Studio" loading="lazy"/><img src={media("goblin-cave.png")} alt="Goblin Cave" loading="lazy"/></div>
      <div className="footer-contact">
        <a href={siteLinks.company} hrefLang="ja">
          {ui.about}{ui.about.toUpperCase() !== "ABOUT US" && <small>ABOUT US</small>}
        </a>
        <div><span>{ui.contact}</span>{ui.contact.toUpperCase() !== "CONTACT US" && <small>CONTACT US</small>}<span className="email">moon_darkside@asharmsii.com</span></div>
        <div><span>{ui.join}</span>{ui.join.toUpperCase() !== "JOIN US" && <small>JOIN US</small>}<span className="email">hr@asharms.com</span></div>
      </div>
      <p>{copy.footer.rights}</p>
    </footer>
    {recruitOpen && <Overlay title={ui.recruit} closeLabel={ui.close} onClose={() => setRecruitOpen(false)}>
      <div className="brief">
        {locale === "zh" && siteLinks.questionnaire ? <>
          <p>{interfaceCopy.zh.recruitInfo}</p>
          <a className="primary-action" href={siteLinks.questionnaire} hrefLang="zh-CN" target="_blank" rel="noreferrer">{ui.apply} ↗</a>
        </> : <p role="status">{ui.pending}</p>}
      </div>
    </Overlay>}
  </main>;
}

