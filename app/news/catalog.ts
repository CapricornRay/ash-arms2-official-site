import type { Locale } from "../content";

export type Category = "important" | "dev" | "film" | "event" | "lore";
export type NewsBlock =
  | string
  | { heading: string }
  | { image: string; caption: string }
  | { gallery: string[]; caption: string }
  | { video: string; poster: string; caption: string }
  | { href: `https://${string}`; label: string };

type Edition = {
  title: string;
  summary: string;
  body: NewsBlock[];
  pinned?: boolean;
  cover?: string;
  action?: "steam" | "apply";
};

export type Article = {
  slug: string;
  date: string;
  category: Category;
  cover: string;
  editions: Partial<Record<Locale, Edition>>;
  sources?: {
    bilibili?: `https://${"www.bilibili.com/video" | "t.bilibili.com"}/${string}`;
    x?: `https://x.com/Asharms2_Staff/status/${string}`;
  };
  // Only an explicitly selected Japanese edition appears on the corporate site.
  corporate?: "NEWS" | "PRODUCTS";
};

export type Story = Pick<Article, "slug" | "date" | "category" | "cover"> &
  Pick<Edition, "title" | "summary" | "pinned">;

export const homeLimit = 4;
export const pageSize = 6;
export const newsPath = (locale: Locale, slug?: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/news/${locale}/${slug ? slug + "/" : ""}`;

export function storiesFor(articles: Article[], locale: Locale): Story[] {
  return articles.flatMap(({ slug, category, date, cover, editions }) => {
    const item = editions[locale];
    if (!item) return [];
    const { title, summary, pinned = false } = item;
    return [{ slug, category, date, cover: item.cover ?? cover, title, summary, pinned }];
  }).sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date));
}

export function pageOf(stories: Story[], category: string | null, requested: number) {
  const active = stories.some(s => s.category === category) ? category : null;
  const filtered = active ? stories.filter(s => s.category === active) : stories;
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Number.isInteger(requested) ? Math.max(1, Math.min(pages, requested)) : 1;
  return { active, pages, page, items: filtered.slice((page - 1) * pageSize, page * pageSize) };
}

export const newsLabels = {
  zh: { important: "重要", dev: "开发日志", film: "影像", event: "活动", lore: "世界观", source: "查看哔哩哔哩原帖", pinned: "置顶", copy: "复制链接", copied: "已复制", list: "新闻列表", empty: "暂无动态" },
  en: { important: "Priority", dev: "Dev Log", film: "Media", event: "Events", lore: "Lore", source: "View the original post on X", pinned: "Pinned", copy: "Copy link", copied: "Link copied", list: "All news", empty: "No news yet" },
  ja: { important: "重要", dev: "開発通信", film: "映像", event: "イベント", lore: "世界観", source: "Xで元の投稿を見る", pinned: "固定", copy: "リンクをコピー", copied: "コピーしました", list: "ニュース一覧", empty: "お知らせはありません" },
  ko: { important: "중요", dev: "개발 노트", film: "영상", event: "이벤트", lore: "세계관", source: "X에서 원문 보기", pinned: "고정", copy: "링크 복사", copied: "복사됨", list: "소식 목록", empty: "등록된 소식이 없습니다" },
  ru: { important: "Важно", dev: "Дневник", film: "Медиа", event: "События", lore: "Мир игры", source: "Открыть исходную публикацию в X", pinned: "Закреплено", copy: "Скопировать ссылку", copied: "Скопировано", list: "Все новости", empty: "Новостей пока нет" },
} satisfies Record<Locale, Record<Category | "source" | "pinned" | "copy" | "copied" | "list" | "empty", string>>;
