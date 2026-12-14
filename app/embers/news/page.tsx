import { Heading } from "../elements";
import { News } from "../news-list";
import { notices } from "../notices";

export const metadata = { title: "お知らせ" };

export default function NewsPage() {
  return <div className="ec-container ec-page">
    <Heading title="NEWS" jp="お知らせ" primary />
    <News items={notices} filter />
  </div>;
}
