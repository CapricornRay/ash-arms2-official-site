import { Heading } from "../elements";
import { GalleryGrid } from "../viewer";

export const metadata = { title: "ギャラリー" };

export default function GalleryPage() {
  return <div className="ec-container ec-page">
    <Heading title="GALLERY" jp="ギャラリー" primary />
    <GalleryGrid />
  </div>;
}
