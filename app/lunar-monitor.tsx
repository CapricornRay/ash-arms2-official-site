"use client";

import { type CSSProperties, useEffect, useState } from "react";
import { media, monitorCopy } from "./content";
import LunarGlobe from "./lunar-globe";
import "./lunar-monitor.css";

const home = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/home/";

// Coordinates in the surface plot's 500 × 340 survey grid.
const origin = { x: 102, y: 266 };
const station = { x: 365, y: 70 };
const course = `M ${origin.x} ${origin.y} L ${station.x} ${station.y}`;

function SurfaceApproach({ progress }: { progress: number }) {
  const fraction = progress / 100;
  const x = origin.x + (station.x - origin.x) * fraction;
  const y = origin.y + (station.y - origin.y) * fraction;
  const chartStyle = {
    "--pan-x": (-2.2 * fraction) + "%",
    "--pan-y": (1.8 * fraction) + "%",
  } as CSSProperties;

  return <div className="telemetry-chart" data-arrived={progress === 100 || undefined} style={chartStyle}>
    <img className="telemetry-terrain" src={media("lunar-contours.svg")} alt="" />
    <svg className="surface-plot" viewBox="0 0 500 340" aria-hidden="true">
      <g className="survey-rules">
        <circle cx={origin.x} cy={origin.y} r="119" />
        <circle cx={origin.x} cy={origin.y} r="236" />
        <circle cx={origin.x} cy={origin.y} r="243" />
        <path d="M-290 380 587 125 M-74 -40 226 480" />
      </g>
      <path className="survey-traverse" d="M-80 213 122 325 242 322 373 206 501 216" />
      <path className="survey-course" d={course} />
      <path className="survey-trail" d={course} pathLength="100"
        strokeDasharray={progress + ' 101'} />
      <g className="survey-destination" transform={`translate(${station.x} ${station.y})`}>
        <circle className="station-ring" r="10" />
        <path className="station-fix" d="M0 -4 4 0 0 4 -4 0Z" />
        <path d="M14 0h10l7 -7h52" />
        <text x="32" y="-13">TARDIS</text>
      </g>
      <g transform={`translate(${origin.x} ${origin.y})`}>
        <g className="survey-vehicle" style={{
          "--vehicle-x": (x - origin.x) + "px",
          "--vehicle-y": (y - origin.y) + "px",
        } as CSSProperties}>
          <path className="vehicle-brackets" d="M-13 -5v-8h8 M5 -13h8v8 M13 5v8h-8 M-5 13h-8v-8" />
          <path className="vehicle-hull" d="M7 -5 -2 6 -2 1 -7 -1Z" />
        </g>
      </g>
    </svg>
  </div>;
}

export default function LunarMonitor() {
  const [reading, setReading] = useState(0);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    let active = true;
    let target = 0;
    let shown = 0;
    let frame = 0;
    let transfer = 0;
    let previous = performance.now();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const destination = home + location.search + location.hash;
    const finish = (degraded: boolean) => {
      if (!active) return;
      active = false;
      cancelAnimationFrame(frame);
      clearTimeout(deadline);
      setFallback(degraded);
      transfer = window.setTimeout(() => location.replace(destination), degraded ? 450 : 900);
    };
    const deadline = window.setTimeout(() => finish(true), 7000);
    const tick = (now: number) => {
      if (!active) return;
      const elapsed = Math.min(100, Math.max(0, now - previous));
      previous = now;
      // Advance only toward milestones confirmed by the HOME asset loader.
      shown = Math.min(target, shown + elapsed * 0.022);
      const step = reduced && shown < target ? 20 : 1;
      setReading(Math.floor(shown / step) * step);
      if (shown >= 100) finish(false);
      else frame = requestAnimationFrame(tick);
    };
    const decode = (file: string) => {
      const image = new Image();
      image.src = media(file);
      return image.decode().then(() => true, () => false);
    };
    async function prepare() {
      target = 33;
      const logo = decode("logo.png");
      const poster = decode("home-poster.jpg");
      if (!await logo) { finish(true); return; }
      target = 67;
      if (!await poster) { finish(true); return; }
      clearTimeout(deadline);
      target = 100;
    }
    frame = requestAnimationFrame(tick);
    void Promise.resolve().then(() => { if (active) void prepare(); });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      clearTimeout(deadline);
      clearTimeout(transfer);
    };
  }, []);
  const stage = Math.floor(reading * (monitorCopy.stages.length - 1) / 100);
  return <main className="telemetry" lang="en">
    <link rel="prefetch" href={home} as="document" />
    <noscript><meta httpEquiv="refresh" content={"0;url="+home} /><a href={home}>{monitorCopy.enter}</a></noscript>
    <div className="telemetry-tube">
      <div className="telemetry-map" aria-hidden="true">
        <SurfaceApproach progress={reading} />
        <div className="telemetry-reticle"><LunarGlobe /></div>
        <div className="telemetry-source" lang="en">LRO / LOLA</div>
      </div>
    </div>
    <div className="telemetry-readout">
      <h1 id="connection-title">{monitorCopy.title}</h1>
      <div className="telemetry-bar" role="progressbar" aria-labelledby="connection-title"
        aria-valuenow={reading} aria-valuemin={0} aria-valuemax={100}>
        <i style={{ width: reading + "%" }} />
      </div>
      <span className="telemetry-count" aria-hidden="true">{reading}%</span>
      <p className="telemetry-status" role="status" aria-atomic="true">
        {fallback ? monitorCopy.fallback : monitorCopy.stages[stage]}
      </p>
    </div>
    <a className="telemetry-recovery" href={home}>{monitorCopy.enter} ↗</a>
  </main>;
}
