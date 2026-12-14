"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { interfaceCopy, media, type Locale } from "./content";

const units = [
  { id: "abrams", name: "M1A1HC Abrams", role: "tank", caption: "TANK", width: 833, height: 588 },
  { id: "marder", name: "Marder 1", role: "ifv", caption: "FIGHTING VEHICLE", width: 490, height: 423 },
  { id: "a10", name: "A-10 Thunderbolt II", role: "air", caption: "ATTACK AIRCRAFT", width: 612, height: 527 },
] as const;

export type DollUnit = (typeof units)[number];
type Direction = -1 | 1;

const totalFrames = 60;
const turnInterval = 72;
const introInterval = 1000 / 15;
const uiAsset = (name: string) => media("dolls/v1/ui/" + name + ".webp");
const unitAsset = (unit: DollUnit, file: string) => media("dolls/v1/" + unit.id + "/" + file);
const armsAsset = (unit: DollUnit, frame: number) =>
  unitAsset(unit, "arms-" + String(frame).padStart(3, "0") + ".webp");
const wrapFrame = (frame: number) => (frame + totalFrames) % totalFrames;

function portraitArt(unit: DollUnit, variant: string) {
  return unitAsset(unit, variant + ".webp");
}

function UnitPortrait({ unit, animate }: { unit: DollUnit; animate: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const played = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const poster = posterRef.current;
    if (!animate || played.current || !canvas || !context || !poster) return;

    const atlas = new Image();
    atlas.decoding = "async";
    atlas.src = unitAsset(unit, "intro.webp");
    let cancelled = false;
    let animation = 0;
    let start: number | undefined;
    let previous = -1;

    context.imageSmoothingQuality = "high";
    function play(now: number) {
      if (cancelled || !canvas || !context) return;
      start ??= now;
      const index = Math.floor((now - start) / introInterval);
      if (index >= 14) {
        played.current = true;
        canvas.hidden = true;
        return;
      }
      if (index !== previous) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(atlas, index % 7 * 275, Math.floor(index / 7) * 400, 275, 400, 0, 0, 550, 800);
        canvas.dataset.frame = String(index);
        canvas.hidden = false;
        previous = index;
      }
      animation = requestAnimationFrame(play);
    }
    void Promise.all([atlas.decode(), poster.decode()]).then(() => {
      if (!cancelled) animation = requestAnimationFrame(play);
    }, () => {});

    return () => {
      cancelled = true;
      cancelAnimationFrame(animation);
      atlas.removeAttribute("src");
      canvas.hidden = true;
    };
  }, [animate, unit]);

  return <div className="dolls-portrait" aria-hidden="true">
    <canvas ref={canvasRef} width={550} height={800} hidden />
    <img ref={posterRef} src={unitAsset(unit, "portrait.png")} width={550} height={800} alt="" decoding="async" />
  </div>;
}

type CachedFrame = { image: HTMLImageElement; ready: Promise<boolean>; decoded: boolean };

function UnitTurntable({ unit, controls, onOpenDetail }: {
  unit: DollUnit;
  controls: { enabled: boolean; hover: boolean; left: string; right: string; detail: string };
  onOpenDetail: () => void;
}) {
  const [frame, setFrame] = useState(0);
  const displayed = useRef(0);
  const requested = useRef(0);
  const running = useRef<Direction | 0>(0);
  const revision = useRef(0);
  const timer = useRef<number>(0);
  const cache = useRef(new Map<number, CachedFrame>());

  const stop = useCallback(() => {
    running.current = 0;
    revision.current += 1;
    requested.current = displayed.current;
    window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    const entries = cache.current;
    const onVisibilityChange = () => { if (document.hidden) stop(); };
    window.addEventListener("blur", stop);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      stop();
      for (const entry of entries.values()) {
        if (!entry.decoded) entry.image.removeAttribute("src");
      }
      entries.clear();
      window.removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [stop]);

  useEffect(() => {
    if (!controls.enabled || !controls.hover) stop();
  }, [controls.enabled, controls.hover, stop]);

  function load(index: number, priority: "auto" | "low" = "auto") {
    const entries = cache.current;
    const cached = entries.get(index);
    if (cached) {
      entries.delete(index);
      entries.set(index, cached);
      if (priority === "auto") cached.image.fetchPriority = priority;
      return cached.ready;
    }
    const image = new Image();
    image.decoding = "async";
    image.fetchPriority = priority;
    image.src = armsAsset(unit, index);
    const entry: CachedFrame = { image, decoded: false, ready: image.decode().then(() => {
      entry.decoded = true;
      while (entries.size > 13) {
        const oldest = [...entries].find(([key, value]) => value.decoded && key !== displayed.current && key !== index);
        if (!oldest) break;
        entries.delete(oldest[0]);
      }
      return true;
    }, () => {
      if (entries.get(index) === entry) entries.delete(index);
      return false;
    }) };
    entries.set(index, entry);
    return entry.ready;
  }

  function warm(index: number, direction: Direction) {
    const entries = cache.current;
    for (let offset = 1; offset <= 5; offset += 1) {
      const pending = [...entries.values()].filter(value => !value.decoded).length;
      if (pending >= 4) break;
      const candidate = wrapFrame(index + offset * direction);
      if (!entries.has(candidate)) void load(candidate, "low");
    }
  }

  function show(index: number) {
    displayed.current = index;
    setFrame(index);
  }

  function spin(direction: Direction) {
    if (!controls.enabled || !controls.hover || running.current === direction) return;
    stop();
    running.current = direction;
    const token = revision.current;

    async function advance() {
      const index = wrapFrame(displayed.current + direction);
      const ready = load(index);
      warm(index, direction);
      const loaded = await ready;
      if (token !== revision.current) return;
      if (!loaded) { stop(); return; }
      show(index);
      timer.current = window.setTimeout(() => { void advance(); }, turnInterval);
    }
    void advance();
  }

  async function step(direction: Direction) {
    if (!controls.enabled || running.current) return;
    requested.current = wrapFrame(requested.current + direction);
    const index = requested.current;
    const token = ++revision.current;
    const loaded = await load(index);
    if (token !== revision.current) return;
    if (loaded) show(index);
    else requested.current = displayed.current;
  }

  return <div className="dolls-turntable">
    <img className="dolls-stage-art" src={uiAsset("stage")} width={822} height={585} alt="" decoding="async" />
    <img className="dolls-machine" src={armsAsset(unit, frame)} width={unit.width} height={unit.height}
      data-frame={frame} alt={unit.name} decoding="async" draggable={false} />
    <button type="button" className="dolls-detail-hit" onClick={onOpenDetail}
      aria-label={controls.detail + " · " + unit.name} title={controls.detail}><span aria-hidden="true">⤢</span></button>
    {(["left", "right"] as const).map(side => {
      const direction: Direction = side === "left" ? 1 : -1;
      return <button key={side} type="button" className={"dolls-turn dolls-turn--" + side}
        aria-label={controls[side]} onPointerEnter={e => { if (e.pointerType === "mouse") spin(direction); }}
        onPointerLeave={e => { if (e.pointerType === "mouse" && running.current === direction) stop(); }}
        onPointerCancel={stop} onClick={() => { void step(direction); }}>
        <span className="dolls-arrow" aria-hidden="true" style={{
          "--dolls-arrow": 'url("' + uiAsset(side) + '")',
          "--dolls-arrow-hover": 'url("' + uiAsset(side + "-hover") + '")',
        } as CSSProperties} />
      </button>;
    })}
  </div>;
}

export default function Dolls({ locale, onOpenDetail }: { locale: Locale; onOpenDetail: (unit: DollUnit) => void }) {
  const labels = interfaceCopy[locale];
  const section = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<number>(0);
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);
  const [preferences, setPreferences] = useState<{ desktop: boolean; motion: boolean; hover: boolean }>();
  const [switching, setSwitching] = useState(false);
  const switchTimer = useRef(0);
  const unit = units[selected];

  useEffect(() => {
    const area = section.current;
    if (!area) return;
    const desktop = window.matchMedia("(min-width: 921px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(any-hover: hover)");
    const sync = () => setPreferences({ desktop: desktop.matches, motion: !reduce.matches, hover: hover.matches });
    for (const preference of [desktop, reduce, hover]) preference.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.42);
      if (entry.intersectionRatio >= 0.08) setEntered(true);
    }, { threshold: [0, 0.08, 0.42] });
    observer.observe(area);
    const initialPreferences = requestAnimationFrame(sync);
    return () => {
      cancelAnimationFrame(initialPreferences);
      observer.disconnect();
      window.clearTimeout(switchTimer.current);
      for (const preference of [desktop, reduce, hover]) preference.removeEventListener("change", sync);
    };
  }, []);

  function choose(index: number) {
    window.clearTimeout(switchTimer.current);
    if (index === selected || !preferences?.motion || !preferences.desktop) {
      setSelected(index);
      setSwitching(false);
      return;
    }
    setSwitching(true);
    switchTimer.current = window.setTimeout(() => {
      setSelected(index);
      setSwitching(false);
    }, 135);
  }

  return <section id="dolls" className="field-section dolls-field" ref={section}>
    <header className="dolls-heading"><span lang="en">DOLLS</span><h2>{labels.dolls}</h2></header>
    <img className="section-art dolls-backdrop" src={media("section-kv-3.webp")} alt="" loading="lazy" decoding="async" />
    <div className="dolls-deck" data-unit={unit.id} data-switching={switching}>
      {entered && preferences && <>
        <UnitTurntable key={"turn-" + unit.id} unit={unit} controls={{
          enabled: visible, hover: preferences.hover && preferences.motion,
          left: labels.turnLeft, right: labels.turnRight, detail: labels.hangar,
        }} onOpenDetail={() => onOpenDetail(unit)} />
        <div className="dolls-cards" role="group" aria-label={labels.dolls}>
          {units.map((item, index) => {
            const active = index === selected;
            const className = "dolls-card dolls-card--" + item.id + (active ? " is-selected" : "");
            const src = preferences.desktop
              ? active ? uiAsset("selected") : portraitArt(item, "card")
              : portraitArt(item, active ? "mobile-selected" : "mobile");
            return <button key={item.id} type="button" className={className} aria-pressed={active}
              aria-label={item.name} onClick={() => choose(index)} style={preferences.desktop && !active ? {
                "--dolls-card-hover": 'url("' + portraitArt(item, "card-hover") + '")',
              } as CSSProperties : undefined}>
              <img src={src} alt="" decoding="async" />
            </button>;
          })}
        </div>
        {preferences.desktop && <UnitPortrait key={"portrait-" + unit.id} unit={unit} animate={preferences.motion && visible} />}
        <h3 key={"name-" + unit.id} className="dolls-name"><img src={portraitArt(unit, "name")} alt={unit.name} decoding="async" /></h3>
        <div key={unit.id + "-role"} className="dolls-role">
          <img src={uiAsset("role")} width={970} height={136} alt="" decoding="async" />
          <span className="dolls-role-label">{labels[unit.role]}</span>
          <span className="dolls-role-caption" lang="en" aria-hidden="true">{unit.caption}</span>
        </div>
      </>}
    </div>
  </section>;
}
