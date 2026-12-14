"use client";

import { useRef, useState } from "react";
import { art, gallery, type Work } from "./data";
import { Arrow } from "./elements";

type Illustration = { src: string; label: string; description?: string; thumb?: string; wide?: string };

function Viewer({ images, mode }: { images: Illustration[]; mode: "shots" | "art" | "compact" }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [position, setPosition] = useState<number | null>(null);
  const selected = position === null ? null : images[position];
  const startX = useRef(0);
  function move(step: number) {
    setPosition(value => value === null ? null : (value + step + images.length) % images.length);
  }

  return <>
    <div className={"ec-grid ec-grid-" + mode}>
      {images.map((item, i) => <button type="button" key={item.src} aria-haspopup="dialog"
        aria-label={item.label + " " + (item.description ?? "") + "を拡大する"}
        onClick={() => { setPosition(i); dialog.current?.showModal(); }}>
        <span className="ec-photo">
          <picture>
            {item.wide && <source media="(min-width: 761px)" srcSet={item.wide} />}
            <img src={item.thumb || item.src} alt={item.label} loading="lazy" />
          </picture>
          <span aria-hidden="true" className="ec-zoom" />
        </span>
        {mode === "art" && <><strong>{item.label}</strong><small>{item.description}</small></>}
      </button>)}
    </div>
    <dialog className="ec-lightbox" ref={dialog} aria-label="画像を拡大表示" onClose={() => setPosition(null)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}>
      <button className="ec-x" type="button" aria-label="閉じる" onClick={() => dialog.current?.close()} />
      {selected && <figure
        onTouchStart={e => { startX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          const dx = startX.current - e.changedTouches[0].clientX;
          if (Math.abs(dx) > 55) move(Math.sign(dx));
        }}>
        <picture key={selected.src}>
          {selected.wide && <source media="(min-width: 761px)" srcSet={selected.wide} />}
          <img alt={selected.label} src={selected.src} />
        </picture>
        <figcaption aria-live="polite">
          <button type="button" aria-label="前の画像" onClick={() => move(-1)}><Arrow direction="left" /></button>
          <div>{selected.label}<small>{selected.description}　{(position ?? 0) + 1} / {images.length}</small></div>
          <button type="button" aria-label="次の画像" onClick={() => move(1)}><Arrow /></button>
        </figcaption>
      </figure>}
    </dialog>
  </>;
}

export function GalleryGrid({ compact = false }: { compact?: boolean }) {
  return <Viewer images={gallery.map(({ key, ...rest }) =>
    ({ ...rest, src: art(key), thumb: art(key + "-sm") }))} mode={compact ? "compact" : "art"} />;
}

export function Screenshots({ images }: { images: Work["images"] }) {
  return <Viewer images={images} mode="shots" />;
}
