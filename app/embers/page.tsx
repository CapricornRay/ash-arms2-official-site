import { home, works } from "./data";
import { Arrow, Cover, Heading, More } from "./elements";
import { Hero } from "./hero";
import { GalleryGrid } from "./viewer";
import { News } from "./news-list";
import { notices } from "./notices";

export default function CorporateHome() {
  return <>
    <Hero />
    <section id="news" className="ec-container ec-block ec-home-news">
      <Heading title="NEWS" jp="お知らせ" />
      <News items={notices.slice(0, 3)} />
      <More href={home + "news/"} />
    </section>
    <section className="ec-home-works">
      <div className="ec-container ec-block">
        <div className="ec-line"><Heading title="PRODUCTS" jp="作品情報" /><More href={home + "products/"} /></div>
        <div className="ec-pair">
          {works.map(work => <a className="ec-feature" key={work.id} href={home + "products/#" + work.id}>
            <Cover work={work} />
            <div><small>{work.platform}</small><strong>{work.name}</strong><Arrow /></div>
          </a>)}
        </div>
      </div>
    </section>
    <section className="ec-container ec-block">
      <div className="ec-line"><Heading title="GALLERY" jp="ギャラリー" /><More href={home + "gallery/"} /></div>
      <GalleryGrid compact />
    </section>
    <a className="ec-company-link" href={home + "company/"}>
      <div className="ec-container ec-line"><Heading title="COMPANY" jp="会社概要" /><Arrow /></div>
    </a>
  </>;
}
