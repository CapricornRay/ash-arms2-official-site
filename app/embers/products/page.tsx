import { works } from "../data";
import { Arrow, Cover, Heading } from "../elements";
import { Screenshots } from "../viewer";

export const metadata = { title: "作品情報" };

export default function ProductsPage() {
  return <div className="ec-container ec-page">
    <Heading title="PRODUCTS" jp="作品情報" primary />
    {works.map((work, i) => <article key={work.id} id={work.id} className="ec-work">
      <div className="ec-work-art">
        <Cover work={work} priority={i === 0} />
        <Screenshots images={work.images} />
      </div>
      <div className="ec-work-text">
        <img src={work.logo} alt="" className="ec-work-logo" />
        <small lang="en">{work.platform}</small>
        <h2>{work.name}</h2>
        <h3>{work.genre}</h3>
        <p>{work.text}</p>
        {work.site && <a href={work.site} className="ec-cta">公式サイトへ<Arrow direction="out" /></a>}
      </div>
    </article>)}
  </div>;
}
