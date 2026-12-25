import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { siteLinks, steamWishlistOpen } from "../app/content.ts";

const projectRoot = new URL("../", import.meta.url);
const clientRoot = new URL("../dist/client/", import.meta.url);
const pagesBase =
  process.env.GITHUB_ACTIONS === "true"
    ? "/ash-arms2-official-site"
    : "";

test("exports an independent telemetry entry and the HOME destination", async () => {
  const entry = await readFile(new URL("index.html", clientRoot), "utf8");
  assert.match(entry, /class="telemetry"/);
  assert.match(entry, /role="progressbar"/);
  assert.ok(entry.includes('<h1 id="connection-title">CONNECTING TO TARDIS</h1>'));
  assert.match(entry, /VERIFYING VISITOR IDENTITY/);
  assert.doesNotMatch(entry, /月面遥测|接收月面影像|接收进度/);
  assert.match(entry, /class="moon-grid" d="M/);
  assert.match(entry, /class="moon-basins" d="M/);
  assert.ok(entry.includes('href="' + pagesBase + '/home/"'));
  assert.ok(entry.includes(pagesBase + "/media/lunar-contours.svg"));
  assert.doesNotMatch(entry, /class="masthead"|id="news"|class="landing-content"/);
  const home = await readFile(new URL("home/index.html", clientRoot), "utf8");
  assert.doesNotMatch(home, /class="telemetry"|class="landing-receiver"/);
});

test("gates Steam links, artwork and sharing text without hiding recruitment", async () => {
  const home = await readFile(new URL("home/index.html", clientRoot), "utf8");
  assert.match(home, /<button[^>]*landing-cta--recruit/);
  assert.equal(home.includes("landing-cta--steam"), steamWishlistOpen);
  assert.equal(home.includes('href="' + siteLinks.steam + '"'), steamWishlistOpen);
  assert.equal(home.includes("/home-hero/steam.png"), steamWishlistOpen);
  for (const page of [home, await readFile(new URL("index.html", clientRoot), "utf8")]) {
    const summaries = page.match(/<meta [^>]*(?:name|property)="(?:og:|twitter:)?description"[^>]*>/g) ?? [];
    assert.equal(summaries.length, 3);
    for (const meta of summaries) assert.equal(meta.includes("Wishlist now"), steamWishlistOpen);
  }
});

test("connects ABOUT US to all Japanese corporate pages under the configured base", async () => {
  const home = await readFile(new URL("home/index.html", clientRoot), "utf8");
  const base = pagesBase + "/embers/";
  assert.ok(home.includes('href="' + base + '"'));
  for (const page of ["", "products/", "gallery/", "company/", "news/", "privacy/"]) {
    const html = await readFile(new URL("embers/" + page + "index.html", clientRoot), "utf8");
    assert.match(html, /<title>[^<]*株式会社EMBERS<\/title>/);
    assert.match(html, /lang="ja"/);
    assert.match(html, /©EMBERS Inc/);
    assert.doesNotMatch(html, /class="telemetry"|<audio|<video|<div class="site-shell"/);
    for (const dst of ["", "news/", "products/", "gallery/", "company/", "privacy/"]) {
      assert.ok(html.includes('href="' + base + dst + '"'), page + " -> " + dst);
    }
    assert.ok(html.includes('href="https://asharms.booth.pm/"'));
    if (pagesBase) assert.doesNotMatch(html, /(?:src|href)="\/(?:assets|media|home|embers)\//);
    for (const match of html.matchAll(/(?:src|srcSet)="([^"]+)"/gi)) {
      for (const value of match[1].split(", ")) {
        const file = value.split(" ")[0];
        if (file.includes("/media/")) {
          assert.ok(file.startsWith(pagesBase + "/media/"), file);
          await access(new URL(file.slice(pagesBase.length + 1), clientRoot));
        }
      }
    }
  }
});

test("exports both works, the gallery, company details and the seven privacy sections", async () => {
  const section = name => readFile(new URL("embers/" + name + "/index.html", clientRoot), "utf8");
  const products = await section("products");
  assert.match(products, /アッシュアームズ -灰燼戦線-/);
  assert.match(products, /Ash Arms II: The Darkside of the Moon/);
  assert.ok(products.includes('href="' + pagesBase + '/home/?lang=ja"'));
  const gallery = await section("gallery");
  for (const key of ["new-year", "anniversary", "summer", "shopping"]) {
    assert.ok(gallery.includes(pagesBase + "/media/embers/" + key + "-sm.webp"));
    await access(new URL("media/embers/" + key + ".webp", clientRoot));
  }
  assert.match(await section("company"), /兵庫県神戸市北区大原一丁目10-1/);
  const policy = await section("privacy");
  assert.equal(policy.match(/<h2>/g)?.length, 7);
  assert.match(policy, /<h2>7\.お問い合わせ<\/h2><p>[^<]*cs_ash@asharms\.com[^<]*<\/p>/);
  assert.doesNotMatch(policy, /新邮箱|info@embers\.com|現在準備中です/);
});

test("exports a complete static homepage", async () => {
  const html = await readFile(new URL("home/index.html", clientRoot), "utf8");

  assert.match(
    html,
    /<title>Ash Arms II: The Darkside of the Moon \| Official Site<\/title>/,
  );
  assert.match(html, /在月之背面，重启战争。/);
  assert.ok(html.includes('<p class="platform-tag">可变型3D美少女机娘/TPS联机/共斗PVE</p>'));
  assert.match(html, /https:\/\/x\.com\/Asharms2_Staff/);
  assert.match(html, /https:\/\/www\.youtube\.com\/@Asharms2/);
  assert.match(html, /ZH/);
  assert.match(html, /EN/);
  assert.match(html, /JA/);
  assert.match(html, /KO/);
  assert.match(html, /RU/);
});

test("uses GitHub Pages-safe asset paths", async () => {
  const html = await readFile(new URL("home/index.html", clientRoot), "utf8");

  assert.match(html, new RegExp(`${pagesBase}/assets/`));
  assert.match(html, new RegExp(`${pagesBase}/media/logo\\.png`));
  assert.match(html, new RegExp(`${pagesBase}/favicon\\.png`));

  if (pagesBase) {
    assert.doesNotMatch(html, /(?:src|href)="\/(?:assets|media)\//);
    assert.doesNotMatch(html, /(?:src|href)="\/favicon\.png/);
  }
});

test("includes the static files required by the homepage", async () => {
  await Promise.all([
    access(new URL("index.html", clientRoot)),
    access(new URL("404.html", clientRoot)),
    access(new URL("favicon.png", clientRoot)),
    access(new URL("media/hero.jpg", clientRoot)),
    access(new URL("media/logo.png", clientRoot)),
    access(new URL("media/home-hero/title.png", clientRoot)),
    access(new URL("media/home-hero/recruit-hover.png", clientRoot)),
    access(new URL(".github/workflows/deploy-pages.yml", projectRoot)),
  ]);
});

test("ships every film, world chapter and unit detail used by the showcase", async () => {
  const files = [
    "lunar-contours.svg",
    "home-loop.mp4", "home-poster.jpg", "pv01.mp3", "embers.png", "goblin-cave.png",
    ...Array.from({ length: 6 }, (_, i) => "section-kv-" + (i + 1) + ".webp"),
    ...["film-gameplay", "film-tgs", "film-transmission"].flatMap(name => [name + ".jpg", name + ".mp4"]),
    ...["abrams", "marder", "a10"].flatMap(name => [name + "-portrait.png", name + "-hangar.jpg"]),
    ...Array.from({ length: 6 }, (_, i) => "world-" + (i + 1)).flatMap(name => [name + ".jpg", name + ".mp4"]),
  ];
  await Promise.all(files.map(file => access(new URL("media/" + file, clientRoot))));
  const html = await readFile(new URL("home/index.html", clientRoot), "utf8");
  for (const id of ["home", "news", "world", "dolls", "media"]) {
    assert.ok(html.includes('id="' + id + '"'), id);
  }
  assert.ok(html.includes("©2026 EMBERS Inc. ALL RIGHTS RESERVED"));
  assert.match(html, /<strong>作战单位<\/strong><small>DOLLS<\/small>/);
  assert.match(html, /<section id="dolls"[^>]*><header[^>]*><span lang="en">DOLLS<\/span><h2>作战单位<\/h2>/);
  for (const address of ["hr@asharms.com", "moon_darkside@asharmsii.com"]) {
    assert.ok(html.includes(address), address);
    assert.ok(!html.includes("mailto:" + address), address);
  }
});

test("ships the on-demand dolls media with all sixty angles", async () => {
  const root = new URL("media/dolls/v1/", clientRoot);
  const files = ["selected", "stage", "role", "left", "left-hover", "right", "right-hover"]
    .map(name => "ui/" + name + ".webp");
  for (const unit of ["abrams", "marder", "a10"]) {
    files.push(...["card.webp", "card-hover.webp", "name.webp", "mobile.webp",
      "mobile-selected.webp", "portrait.png", "intro.webp"].map(file => unit + "/" + file));
    files.push(...Array.from({length: 60}, (_, i) =>
      unit + "/arms-" + String(i).padStart(3, "0") + ".webp"));
  }
  await Promise.all(files.map(file => access(new URL(file, root))));
  const html = await readFile(new URL("home/index.html", clientRoot), "utf8");
  assert.doesNotMatch(html, new RegExp("media/dolls/v1/[^\" ]+/(?:intro|arms-[0-9]+)[.]webp"));
});
