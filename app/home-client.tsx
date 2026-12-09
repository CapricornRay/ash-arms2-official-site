"use client";

import { useEffect, useRef, useState } from "react";
import { content, interfaceCopy, media, localeLabels, locales, siteLinks, socialLinks, type Locale } from "./content";
import Showcase, { AmbientVideo, Overlay } from "./showcase";

const STEAM_URL = "https://store.steampowered.com/app/4483300/";
const navigation = [
  ["home", "home", "HOME"], ["news", "news", "NEWS"], ["world", "world", "WORLD"],
  ["dolls", "dolls", "DOLLS"], ["media", "films", "FILMS"],
] as const;
const socialMarks = { x: "𝕏", youtube: "▶", bilibili: "••", weibo: "微博", rednote: "小红书" };

export default function Home() {
  const [locale, setLocale] = useState<Locale>("zh");
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);
  const [section, setSection] = useState("home");
  const [solid, setSolid] = useState(false);
  const [popup, setPopup] = useState<"recruit" | "about" | null>(null);
  const [filmOpen, setFilmOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const filmGuard = useRef(false);
  const languageControl = useRef<HTMLDivElement>(null);
  const copy = content[locale];
  const ui = interfaceCopy[locale];

  useEffect(() => {
    const saved = localStorage.getItem("asharms-locale") as Locale | null;
    const restoreLocale = requestAnimationFrame(() => { if (saved && locales.includes(saved)) setLocale(saved); });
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
        <img className="game-logo" src={media("logo.png")} alt="Ash Arms II: The Darkside of the Moon" />
        <p className="platform-tag"><i />{copy.hero.eyebrow}</p>
        <h1>{copy.hero.title}</h1>
        <div className="landing-actions">
          <button className="primary-action" onClick={() => setPopup("recruit")}>{ui.recruit}<span>↗</span></button>
          <a className="wishlist" href={STEAM_URL} target="_blank" rel="noreferrer">{copy.hero.primary}<b>↗</b></a>
        </div>
      </div>
      <aside className={"community-rail"+(socialOpen?" expanded":"")} aria-label={ui.social}>
        <button className="rail-toggle" aria-label={ui.social} aria-expanded={socialOpen} onClick={() => setSocialOpen(!socialOpen)}>◎</button>
        <div>{socialLinks.map(s => <a key={s.key} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}><b className={"social-icon-"+s.key} aria-hidden="true">{socialMarks[s.key]}</b><span>{s.label}</span></a>)}</div>
      </aside>
      <a className="downlink" href="#news" aria-label={copy.hero.scroll}><span aria-hidden="true">↓</span></a>
    </section>

    <Showcase locale={locale} setFilmOpen={handleFilm} />
    <footer className="base-footer">
      <div className="studio-marks"><img src={media("embers.png")} alt="Embers Studio" loading="lazy"/><img src={media("goblin-cave.png")} alt="Goblin Cave" loading="lazy"/></div>
      <div className="footer-contact">
        <div>{siteLinks.company ? <a href={siteLinks.company}>{ui.about}</a> : <button onClick={() => setPopup("about")}>{ui.about}</button>}{ui.about.toUpperCase() !== "ABOUT US" && <small>ABOUT US</small>}</div>
        <div><span>{ui.contact}</span>{ui.contact.toUpperCase() !== "CONTACT US" && <small>CONTACT US</small>}<span className="email">moon_darkside@asharmsii.com</span></div>
        <div><span>{ui.join}</span>{ui.join.toUpperCase() !== "JOIN US" && <small>JOIN US</small>}<span className="email">hr@asharms.com</span></div>
      </div>
      <p>{copy.footer.rights}</p>
    </footer>
    {popup && <Overlay title={popup==="recruit"?ui.recruit:ui.about} closeLabel={ui.close} onClose={() => setPopup(null)}>
      <div className="brief">{popup==="about"?<p>{ui.aboutPending}</p>:siteLinks.questionnaire?
        <a className="primary-action" href={siteLinks.questionnaire} target="_blank" rel="noreferrer">{ui.apply} ↗</a>:<p role="status">{ui.pending}</p>}</div>
    </Overlay>}
  </main>;
}

