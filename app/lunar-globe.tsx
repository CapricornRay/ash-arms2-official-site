"use client";

import { useEffect, useRef } from "react";
import basins from "./lunar-basins.json";

type Point = [number, number, number];
type Line = Point[];
const rad = Math.PI / 180;
const radius = 148;
const pitch = 26 * rad;
const roll = -13 * rad;
const sinPitch = Math.sin(pitch);
const cosPitch = Math.cos(pitch);
const sinRoll = Math.sin(roll);
const cosRoll = Math.cos(roll);
const initialHeading = 85 * rad;

function onSphere(lon: number, lat: number): Point {
  const parallel = Math.cos(lat * rad);
  return [parallel * Math.sin(lon * rad), Math.sin(lat * rad), parallel * Math.cos(lon * rad)];
}

function latitude(degrees: number): Line {
  return Array.from({length: 97}, (_, i) => onSphere(i * 360 / 96, degrees));
}

const grid: Line[] = [];
for (let lon = 0; lon < 360; lon += 24) {
  grid.push(Array.from({length: 49}, (_, i) => onSphere(lon, -90 + i * 180 / 48)));
}
for (let lat = -60; lat <= 60; lat += 20) {
  if (lat !== 0) grid.push(latitude(lat));
}
const equator = [latitude(0)];
const relief = basins.map(line => line.map(([lon, lat]) => onSphere(lon, lat)));

function project(lines: Line[], heading: number) {
  const sin = Math.sin(heading), cos = Math.cos(heading);
  const commands: string[] = [];
  function command(op: string, x: number, y: number) {
    commands.push(op + (160 + radius * x).toFixed(1) + "," + (160 - radius * y).toFixed(1));
  }
  for (const line of lines) {
    let previous: Point | undefined;
    for (const [east, north, front] of line) {
      const x = east * cos - front * sin;
      const z = east * sin + front * cos;
      const y = north * cosPitch - z * sinPitch;
      const depth = north * sinPitch + z * cosPitch;
      const sx = x * cosRoll - y * sinRoll;
      const sy = x * sinRoll + y * cosRoll;
      // Clip lines at the limb so the rear mesh cannot show through the Moon.
      if (previous && (previous[2] >= 0) !== (depth >= 0)) {
        const t = previous[2] / (previous[2] - depth);
        command(depth >= 0 ? "M" : "L", previous[0] + (sx - previous[0]) * t, previous[1] + (sy - previous[1]) * t);
      }
      if (depth >= 0) command(previous ? "L" : "M", sx, sy);
      previous = [sx, sy, depth];
    }
  }
  return commands.join("");
}

const layers = [grid, relief, equator];
const initial = layers.map(lines => project(lines, initialHeading));

export default function LunarGlobe() {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const paths = Array.from(svg.current?.querySelectorAll<SVGPathElement>("path") ?? []);
    if (!paths.length) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    let angle = initialHeading;
    let previous = performance.now();
    function draw() {
      const now = performance.now();
      angle += Math.min(now - previous, 100) * .00025;
      previous = now;
      layers.forEach((lines, index) => paths[index].setAttribute("d", project(lines, angle)));
      timer = window.setTimeout(draw, 65);
    }
    function sync() {
      window.clearTimeout(timer);
      if (!document.hidden && !reduced.matches) {
        previous = performance.now();
        draw();
      }
    }
    sync();
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return <svg className="telemetry-globe" ref={svg} viewBox="0 0 320 320" aria-hidden="true">
    <circle className="moon-limb" cx="160" cy="160" r={radius} />
    <path className="moon-grid" d={initial[0]} />
    <path className="moon-basins" d={initial[1]} />
    <path className="moon-equator" d={initial[2]} />
  </svg>;
}
