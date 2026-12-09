"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { content, interfaceCopy, type Locale } from "./content";
import chapters from "./world.json";

export const media = (file: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/${file}`;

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

const newsImages = ["hero.jpg", "ground.jpg", "combat-a.jpg"];
const units = [
  { name: "M1A1HC Abrams", short: "Abrams", id: "abrams", role: "tank", detail: "abrams-hangar.jpg" },
  { name: "Marder 1", short: "Marder 1", id: "marder", role: "ifv", detail: "marder-hangar.jpg" },
  { name: "A-10 Thunderbolt II", short: "A-10", id: "a10", role: "air", detail: "a10-hangar.jpg" },
] as const;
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

type Panel = "all" | "news" | "unit" | "film" | null;

export default function Showcase({ locale, setFilmOpen }: { locale: Locale; setFilmOpen: (open: boolean) => void }) {
  const ui = interfaceCopy[locale];
  const stories = content[locale].news.items;
  const [filter, setFilter] = useState(-1);
  const [storyIndex, setStoryIndex] = useState(0);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [unitIndex, setUnitIndex] = useState(0);
  const [filmIndex, setFilmIndex] = useState(0);
  const [panel, setPanel] = useState<Panel>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const story = stories[storyIndex];
  const chapter = chapters[locale][chapterIndex];
  const unit = units[unitIndex];
  const film = films[filmIndex];
  const previousFilm = (filmIndex + films.length - 1) % films.length;
  const nextFilm = (filmIndex + 1) % films.length;
  const categoryIndices = stories.map((_, i) => i).filter(i => stories.findIndex(s => s.tag === stories[i].tag) === i);

  function turnChapter(direction: number) {
    setChapterIndex(i => (i + direction + chapters[locale].length) % chapters[locale].length);
  }
  function closePanel() {
    if (panel === "film") setFilmOpen(false);
    setPanel(null);
  }
  function openFilm() { setFilmOpen(true); setPanel("film"); }
  const openNews = (index: number) => { setStoryIndex(index); setPanel("news"); };
  return <>
    <section id="news" className="field-section news-field">
      <Heading title={ui.news} english="NEWS" />
      <SectionArt image={1} />
      <div className="news-layout" data-reveal>
        <div>
          <div className="filters" aria-label={ui.news}>{[-1,...categoryIndices].map(i =>
            <button key={i} aria-pressed={filter === i} onClick={() => { setFilter(i); setStoryIndex(i < 0 ? 0 : i); }}>{i === -1 ? ui.latest : stories[i].tag}</button>)}</div>
          <div className="story-list">{stories.map((item,i) => (filter < 0 || item.tag === stories[filter].tag) &&
            <button key={i} className={storyIndex === i ? "is-current" : ""} onMouseEnter={() => setStoryIndex(i)} onFocus={() => setStoryIndex(i)} onClick={() => openNews(i)}>
              <span><small>{item.tag}</small><time>{item.date}</time></span><strong>{item.title}</strong>
            </button>)}</div>
          <button className="text-action" onClick={() => setPanel("all")}>{ui.more} <b>↗</b></button>
        </div>
        <button className="news-cover frame" onClick={() => openNews(storyIndex)} aria-label={story.title}>
          <img key={storyIndex} src={media(newsImages[storyIndex])} alt="" loading="lazy" />
          <span className="cover-caption">{story.title}<b>↗</b></span>
        </button>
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

    <section id="dolls" className="field-section dolls-field">
      <Heading title={ui.dolls} english="DOLLS" />
      <SectionArt image={3} />
      <div className="unit-layout" data-reveal>
        <div className="unit-copy"><span className="role-chip">{ui[unit.role]}</span><h3 key={unit.id}>{unit.name}</h3>
          <div className="unit-select">{units.map((u,i) => <button key={u.id} aria-pressed={unitIndex===i} onClick={() => setUnitIndex(i)}>
            <img src={media(u.id+"-portrait.png")} alt="" loading="lazy"/><span>{u.short}</span></button>)}</div>
        </div>
        <button className="unit-detail frame" onClick={() => setPanel("unit")} aria-label={ui.hangar+" · "+unit.name}>
          <img key={unit.id} src={media(unit.detail)} alt={unit.name} loading="lazy"/><span className="zoom-mark">⤢</span>
        </button>
      </div>
    </section>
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
    {panel && <Overlay title={panel==="film"?ui[film.title]:panel==="unit"?unit.name:panel==="news"?story.title:ui.news} closeLabel={ui.close} onClose={closePanel}>
      {panel==="film" && <video className="full-player" controls playsInline autoPlay src={media(film.id+".mp4")} poster={media(film.id+".jpg")} />}
      {panel==="unit" && <img className="full-unit" src={media(unit.detail)} alt={unit.name} />}
      {panel==="news" && <article className="brief"><time>{story.date} · {story.tag}</time><p>{story.summary}</p></article>}
      {panel==="all" && <div className="story-list">{stories.map((s,i) => <button key={i} onClick={() => openNews(i)}><time>{s.date}</time><strong>{s.title}</strong></button>)}</div>}
    </Overlay>}
  </>;
}

