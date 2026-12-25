"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { interfaceCopy, media, type Locale } from "./content";
import type { Story } from "./news/catalog";
import { NewsFeed } from "./news/feeds";
import chapters from "./world.json";
import Dolls, { type DollUnit } from "./dolls";

export function Overlay({ title, closeLabel, onClose, children }: {
  title: string; closeLabel: string; onClose: () => void; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const overflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
    };
  }, []);
  return <dialog className="intel-dialog" ref={ref} aria-label={title}
    onCancel={e => { e.preventDefault(); onClose(); }}
    onClick={e => { if (e.target === ref.current) onClose(); }}>
    <div className="dialog-inner">
      <header><h2>{title}</h2><button type="button" className="icon-button" aria-label={closeLabel} onClick={onClose}>×</button></header>
      {children}
    </div>
  </dialog>;
}

export function AmbientVideo({ file, poster, className }: { file: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden && !reduced.matches) {
        if (!video.getAttribute("src")) video.src = media(file);
        void video.play().catch(() => {});
      } else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(video);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); reduced.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); video.pause(); };
  }, [file]);
  return <video className={className} ref={ref} poster={media(poster)} muted loop playsInline preload="none" aria-hidden="true" />;
}

const films = [
  { id: "film-gameplay", title: "gameplay", background: 4 },
  { id: "film-tgs", title: "tgs", background: 6 },
  { id: "film-transmission", title: "transmission", background: 5 },
] as const;

function SectionArt({ image }: { image: number }) {
  return <img className="section-art" src={media(`section-kv-${image}.webp`)} alt="" loading="lazy" decoding="async" />;
}

function Heading({ title, english }: { title: string; english: string }) {
  return <header className="chapter-heading" data-reveal>
    {title.toUpperCase() !== english && <span lang="en">{english}</span>}<h2>{title}</h2><i aria-hidden="true" />
  </header>;
}

type Panel = "unit" | "film" | null;

export default function Showcase({ locale, stories, setFilmOpen }: { locale: Locale; stories: Story[]; setFilmOpen: (open: boolean) => void }) {
  const ui = interfaceCopy[locale];
  const [chapterIndex, setChapterIndex] = useState(0);
  const [detailUnit, setDetailUnit] = useState<DollUnit | null>(null);
  const [filmIndex, setFilmIndex] = useState(0);
  const [panel, setPanel] = useState<Panel>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const chapter = chapters[locale][chapterIndex];
  const film = films[filmIndex];
  const previousFilm = (filmIndex + films.length - 1) % films.length;
  const nextFilm = (filmIndex + 1) % films.length;

  function turnChapter(direction: number) {
    setChapterIndex(i => (i + direction + chapters[locale].length) % chapters[locale].length);
  }
  function closePanel() {
    if (panel === "film") setFilmOpen(false);
    setPanel(null);
  }
  function openFilm() { setFilmOpen(true); setPanel("film"); }
  return <>
    <section id="news" className="field-section news-field">
      <Heading title={ui.news} english="NEWS" />
      <SectionArt image={1} />
      <div className="news-layout" data-reveal>
        <NewsFeed key={locale} stories={stories} locale={locale} />
      </div>
    </section>

    <section id="world" className="field-section world-field">
      <Heading title={ui.world} english="WORLD" />
      <SectionArt image={2} />
      <div className="world-layout" data-reveal>
        <div className="world-screen frame" onTouchStart={e => { const t = e.touches[0]; swipeStart.current = {x:t.clientX,y:t.clientY}; }}
          onTouchEnd={e => { const start = swipeStart.current; swipeStart.current = null; if (!start) return; const t = e.changedTouches[0]; const dx = t.clientX-start.x; if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(t.clientY-start.y)) turnChapter(dx<0?1:-1); }}>
          <AmbientVideo key={chapterIndex} file={`world-${chapterIndex+1}.mp4`} poster={`world-${chapterIndex+1}.jpg`} />
        </div>
        <div className="chapter-copy">
          <span className="page-index">{String(chapterIndex+1).padStart(2,"0")} <i>/ 06</i></span>
          <article key={locale+chapterIndex} className="world-text"><h3>{chapter.title}</h3>{chapter.paragraphs.map((p,i) => <p key={i}>{p}</p>)}</article>
          <div className="pager"><div className="ticks">{chapters[locale].map((c,i) => <button key={i} title={c.title} aria-label={c.title} aria-pressed={i===chapterIndex} onClick={() => setChapterIndex(i)} />)}</div>
            <button className="icon-button" aria-label={ui.prev} onClick={() => turnChapter(-1)}>←</button>
            <button className="icon-button" aria-label={ui.next} onClick={() => turnChapter(1)}>→</button></div>
        </div>
      </div>
    </section>

    <Dolls locale={locale} onOpenDetail={unit => { setDetailUnit(unit); setPanel("unit"); }} />
    <section id="media" className="field-section film-field">
      <Heading title={ui.films} english="FILMS" />
      <SectionArt image={film.background} />
      <div data-reveal><div className="film-stage">
        <button className="film-side" aria-label={ui.prev} onClick={() => setFilmIndex(previousFilm)}>
          <img src={media(films[previousFilm].id+".jpg")} alt="" loading="lazy"/><b>←</b>
        </button>
        <button className="film-cover frame" onClick={openFilm} aria-label={ui.play+" · "+ui[film.title]}>
        <img src={media(film.id+".jpg")} key={film.id} alt="" loading="lazy"/><span className="round-play">▶</span></button>
        <button className="film-side" aria-label={ui.next} onClick={() => setFilmIndex(nextFilm)}>
          <img src={media(films[nextFilm].id+".jpg")} alt="" loading="lazy"/><b>→</b>
        </button></div>
        <div className="film-strip"><button className="film-title" onClick={openFilm}>{ui[film.title]} <span>↗</span></button>
          <div className="film-thumbs">{films.map((f,i) => <button key={f.id} aria-label={ui[f.title]} aria-pressed={filmIndex===i} onClick={() => setFilmIndex(i)}>
            <img src={media(f.id+".jpg")} alt="" loading="lazy"/><span>0{i+1}</span></button>)}</div>
        </div>
      </div>
    </section>
    {panel && <Overlay title={panel==="film"?ui[film.title]:detailUnit?.name ?? ui.hangar} closeLabel={ui.close} onClose={closePanel}>
      {panel==="film" && <video className="full-player" controls playsInline autoPlay src={media(film.id+".mp4")} poster={media(film.id+".jpg")} />}
      {panel==="unit" && detailUnit && <img className="full-unit" src={media(detailUnit.id + "-hangar.jpg")} alt={detailUnit.name} />}
    </Overlay>}
  </>;
}

