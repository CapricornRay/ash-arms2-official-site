"use client";

import { useEffect, useRef, useState } from "react";
import { home, works } from "./data";
import { Arrow, Cover } from "./elements";

const twoDigits = (number: number) => String(number).padStart(2, "0");

export function Hero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const region = useRef<HTMLElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const current = works[index];

  function change(step: number) {
    setPlaying(false);
    setIndex(i => (i + step + works.length) % works.length);
  }

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => { if (reduced.matches) setPlaying(false); };
    onChange();
    reduced.addEventListener("change", onChange);
    let inView = true;
    const check = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([slide]) => {
      inView = slide.isIntersecting;
      check();
    });
    if (region.current) observer.observe(region.current);
    document.addEventListener("visibilitychange", check);
    return () => {
      reduced.removeEventListener("change", onChange);
      document.removeEventListener("visibilitychange", check);
      observer.disconnect();
    };
  }, []);

  return <section ref={region} className="ec-hero" aria-label="ピックアップ作品" aria-roledescription="カルーセル"
    data-playing={playing && visible}
    onKeyDown={e => {
      if (e.key === "ArrowLeft") change(-1);
      if (e.key === "ArrowRight") change(1);
    }}>
    <h1 className="ec-sr">株式会社EMBERS</h1>
    <div className="ec-frame"
      onTouchStart={e => { start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchEnd={e => {
        if (!start.current) return;
        const dx = start.current.x - e.changedTouches[0].clientX;
        const dy = start.current.y - e.changedTouches[0].clientY;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) change(Math.sign(dx));
        start.current = null;
      }}>
      {works.map((work, i) => <div className="ec-slide" key={work.id} aria-hidden={i !== index}>
        <Cover work={work} priority={i === 0} />
        <img className="ec-game-logo" alt="" src={work.logo} />
      </div>)}
    </div>
    <div className="ec-rail">
      <span aria-hidden="true">{twoDigits(index + 1)}</span>
      <div className="ec-track" aria-hidden="true"><i key={index} onAnimationEnd={() => {
        if (playing && visible) setIndex(i => (i + 1) % works.length);
      }} /></div>
      <span aria-hidden="true">{twoDigits(works.length)}</span>
      <button type="button" className="ec-play" aria-label={playing ? "自動再生を停止" : "自動再生を開始"}
        onClick={() => setPlaying(p => !p)}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M3 2h3v10H3zm5 0h3v10H8z" : "M3 1v12l10-6z"} />
        </svg>
      </button>
      <a href="#news" className="ec-scroll"><span>SCROLL</span><Arrow direction="down" /></a>
    </div>
    <div className="ec-caption">
      <a href={home + "products/#" + current.id} aria-live={playing ? "off" : "polite"}>
        <span key={index}>{current.name}</span><Arrow direction="out" />
      </a>
      <button type="button" aria-label="前の作品" onClick={() => change(-1)}><Arrow direction="left" /></button>
      <button type="button" aria-label="次の作品" onClick={() => change(1)}><Arrow /></button>
    </div>
  </section>;
}
