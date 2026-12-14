import { art, works } from "./data";

export function Arrow({ direction = "right" }: { direction?: "right" | "left" | "up" | "down" | "out" }) {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
    strokeWidth="1.75" className={"ec-arrow ec-arrow-" + direction} aria-hidden="true">
    <path d="M2 12H21M13 4l8 8-8 8" />
  </svg>;
}

export function Heading({ title, jp, primary = false }: { title: string; jp: string; primary?: boolean }) {
  const Tag = primary ? "h1" : "h2";
  return <Tag className="ec-heading"><span lang="en">{title}</span><small>{jp}</small></Tag>;
}

export function More({ href, label = "一覧を見る" }: { href: string; label?: string }) {
  return <a className="ec-more" href={href}>{label}<Arrow /></a>;
}

export function Cover({ work, priority = false }: { work: typeof works[number]; priority?: boolean }) {
  return <picture className={"ec-cover ec-" + work.id}>
    {work.id === "ash-arms" && <>
      <source media="(max-width: 760px)" srcSet={art("group-sm") + " 1104w, " + art("group") + " 2208w"}
        sizes={priority ? "(max-width: 550px) 290vw, 100vw" : "100vw"} />
      <source srcSet={art("group-wide-sm") + " 1104w, " + work.hero + " 2688w"} sizes={priority ? "95vw" : "(max-width: 980px) 95vw, 55vw"} />
    </>}
    <img src={work.hero} alt={work.name} fetchPriority={priority ? "high" : "auto"}
      loading={priority ? "eager" : "lazy"} />
  </picture>;
}
