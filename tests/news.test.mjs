import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { articles } from "../app/news/articles.ts";
import { homeLimit, pageOf, pageSize, storiesFor } from "../app/news/catalog.ts";
import { locales, siteLinks, steamWishlistOpen } from "../app/content.ts";

const root = new URL("../dist/client/", import.meta.url);
const base = process.env.GITHUB_ACTIONS === "true" ? "/ash-arms2-official-site" : "";
const html = path => readFile(new URL(path + "index.html", root), "utf8");
const escapeText = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;").replaceAll("'", "&#x27;");

test("pins before sorting by date, keeps localized covers, and omits untranslated news", () => {
  const sample = [
    { slug: "a", date: "2026-10-01", cover: "a.jpg", editions: { zh: { cover: "cn.jpg" } } },
    { slug: "b", date: "2026-09-01", cover: "b.jpg", editions: { zh: { pinned: true }, ja: {} } },
    { slug: "c", date: "2026-12-05", cover: "c.jpg", editions: { zh: {} } },
  ];
  const zh = storiesFor(sample, "zh");
  assert.deepEqual(zh.map(s => s.slug), ["b", "c", "a"]);
  assert.deepEqual(zh.map(s => s.cover), ["b.jpg", "c.jpg", "cn.jpg"]);
  assert.deepEqual(storiesFor(sample, "ja").map(s => s.slug), ["b"]);
  assert.deepEqual(storiesFor(sample, "en"), []);
});

test("filters before pagination and clamps invalid page or category parameters", () => {
  const rows = Array.from({ length: pageSize * 2 + 1 }, (_, i) => ({
    category: i % 2 ? "film" : "dev", slug: String(i),
  }));
  assert.equal(pageOf(rows, null, 1).items.length, pageSize);
  assert.deepEqual(pageOf(rows, "dev", 2).items, rows.slice(-1));
  assert.equal(pageOf(rows, "film", 3).page, 1);
  assert.equal(pageOf(rows, null, 999).page, 3);
  assert.equal(pageOf(rows, "unknown", NaN).active, null);
  assert.equal(pageOf(rows, null, -1).page, 1);
  assert.equal(pageOf(rows, null, 1.5).page, 1);
  assert.deepEqual(pageOf([], "dev", 5).items, []);
});

test("maps original posts to the correct region and retains the official dates", () => {
  const seen = new Set();
  for (const { slug, sources, editions, date } of articles) {
    if (!sources) continue;
    for (const url of Object.values(sources)) {
      assert.ok(!seen.has(url), url);
      seen.add(url);
    }
    assert.equal(!!editions.zh, !!sources.bilibili, slug);
    if (sources.bilibili) assert.match(sources.bilibili, /^https:\/\/(?:t\.bilibili\.com\/\d+|www\.bilibili\.com\/video\/BV\w+\/)$/);
    assert.equal(Object.keys(editions).some(l => l !== "zh"), !!sources.x, slug);
    if (sources.x) {
      const id = sources.x.match(/^https:\/\/x\.com\/Asharms2_Staff\/status\/(\d+)$/)?.[1];
      assert.ok(id, slug);
      // X post IDs encode the timestamp in their upper bits. Compare the local publication day in Japan.
      const ms = Number(BigInt(id) >> 22n) + 1288834974657;
      assert.equal(new Date(ms + 9 * 3600000).toISOString().slice(0, 10), date, slug);
    }
  }
});

test("exports every translated route once, with valid covers, metadata, media and locale-specific actions", async () => {
  const manifest = JSON.parse(await readFile(new URL("../dist/server/vinext-prerender.json", import.meta.url), "utf8"));
  const rendered = manifest.routes.filter(r => r.status === "rendered" && r.path?.startsWith("/news/")).map(r => r.path);
  const expected = [];
  assert.equal(new Set(articles.map(a => a.slug)).size, articles.length, "duplicate news slug");
  for (const article of articles) {
    assert.match(article.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.match(article.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(article.date).toISOString().slice(0, 10), article.date);
    assert.ok(Object.keys(article.editions).every(l => locales.includes(l)));
    if (article.corporate) assert.ok(article.editions.ja, article.slug);
  }
  for (const locale of locales) {
    const dir = "news/" + locale + "/";
    expected.push("/news/" + locale);
    const list = await html(dir);
    const stories = storiesFor(articles, locale);
    assert.equal((list.match(/class="archive-row"/g) || []).length, Math.min(stories.length, pageSize));
    for (const [index, story] of stories.entries()) {
      const path = dir + story.slug;
      const { editions, sources } = articles.find(a => a.slug === story.slug);
      const entry = editions[locale];
      expected.push("/" + path);
      if (index < pageSize) assert.ok(list.includes('href="' + base + "/" + path + '/"'), path);
      const page = await html(path + "/");
      const origin = locale === "zh" ? sources?.bilibili : sources?.x;
      assert.deepEqual([...page.matchAll(/class="dispatch-source"><a href="([^"]+)"/g)].map(m => m[1]),
        origin ? [origin] : [], path);
      for (const block of entry.body) {
        if (typeof block === "string" || !("gallery" in block)) continue;
        assert.ok(block.gallery.length);
        for (const image of block.gallery) {
          assert.ok(page.includes('href="' + base + '/media/' + image + '"'), image);
          assert.ok(page.includes('src="' + base + '/media/' + image + '"'), image);
        }
      }
      assert.ok(page.includes("<h1>" + escapeText(story.title) + "</h1>"), path);
      assert.ok(page.includes('property="og:title" content="' + escapeText(story.title)), path);
      assert.ok(page.includes('src="' + base + "/media/" + story.cover + '"'), path);
      assert.ok(page.includes('href="' + base + "/" + dir + '"'), path);
      assert.ok(page.includes('href="' + base + "/home/?lang=" + locale + '"'), path);
      assert.equal(page.includes('href="' + siteLinks.questionnaire + '"') && !!siteLinks.questionnaire,
        locale === "zh" && entry.action === "apply" && !!siteLinks.questionnaire, path);
      assert.equal(page.includes('href="' + siteLinks.steam + '"'), steamWishlistOpen && entry.action === "steam", path);
      assert.ok(entry.body.length > 0, path);
      for (const match of page.matchAll(/(?:src|poster)="([^"]*\/media\/[^"]+)"/g)) {
        assert.ok(match[1].startsWith(base + "/media/"), match[1]);
        await access(new URL(match[1].slice(base.length + 1), root));
      }
      if (base) assert.doesNotMatch(page, /(?:href|src|poster)="\/(?:news|media|home|assets)\//);
    }
  }
  assert.deepEqual(rendered.sort(), expected.sort());
});

test("limits home stories and links corporate notices only to opted-in Japanese articles", async () => {
  const home = (await html("home/")).split('<section id="news"')[1].split("</section>")[0];
  const top = storiesFor(articles, "zh").slice(0, homeLimit);
  const urls = [...home.matchAll(/href="([^"]+\/news\/zh\/[^/"]+\/)"/g)].map(m => m[1]);
  assert.deepEqual(urls, [...top, ...top.slice(0,1)].map(s => base + "/news/zh/" + s.slug + "/"));
  const company = await html("embers/news/");
  for (const article of articles) {
    assert.equal(company.includes('href="' + base + "/news/ja/" + article.slug + '/"'), !!article.corporate);
  }
  assert.doesNotMatch(company, /\/news\/(zh|en|ko|ru)\//);
});
