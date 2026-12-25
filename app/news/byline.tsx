import type { Locale } from "../content";
import { newsLabels, type Story } from "./catalog";

export function Byline({ story, locale }: { story: Story; locale: Locale }) {
  const labels = newsLabels[locale];
  return <span className="dispatch-meta">
    {story.pinned && <span className="pin-tag">
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1h8v2h-1v4l2 2v1H9l-1 6-1-6H3V9l2-2V3H4Z" /></svg>
      {labels.pinned}
    </span>}
    <small>{labels[story.category]}</small>
    <time dateTime={story.date}>{story.date.replaceAll("-", ".")}</time>
  </span>;
}
