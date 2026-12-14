import type { Metadata, Viewport } from "next";
import { media } from "../content";
import { art, goods, home, navigation } from "./data";
import { Arrow } from "./elements";
import { Header } from "./header";
import "./embers.css";

const title = "株式会社EMBERS";
const description = "株式会社EMBERSの公式サイト。『アッシュアームズ -灰燼戦線-』をはじめとする作品情報、お知らせ、会社概要、ギャラリーをご覧いただけます。";
export const metadata: Metadata = {
  title: { default: title, template: "%s | 株式会社EMBERS" },
  description, applicationName: title,
  keywords: ["株式会社EMBERS", "アッシュアームズ", "灰燼戦線", "Ash Arms II"],
  icons: { icon: art("brand"), shortcut: art("brand") },
  openGraph: { title, description, locale: "ja_JP", type: "website" },
  twitter: { card: "summary", title, description },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function CorporateLayout({ children }: { children: React.ReactNode }) {
  return <div className="ec" id="top" lang="ja">
    <a href="#content" className="ec-skip">本文へ移動</a>
    <Header />
    <main id="content">{children}</main>
    <footer className="ec-footer">
      <div className="ec-container">
        <div className="ec-footer-head">
          <a href={home} className="ec-brand"><img src={media("embers.png")} width="70" height="70" alt="" />株式会社EMBERS</a>
          <nav aria-label="フッター">{navigation.map(({ name, href }) =>
            <a key={name} href={href} {...(href === goods ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {name}{href === goods && <Arrow direction="out" />}</a>)}</nav>
          <a href="#top" className="ec-top" aria-label="ページの先頭へ"><Arrow direction="up" /></a>
        </div>
        <div className="ec-colophon"><small>©EMBERS Inc</small>
          <a href={home + "privacy/"}>プライバシーポリシー</a></div>
      </div>
    </footer>
  </div>;
}
