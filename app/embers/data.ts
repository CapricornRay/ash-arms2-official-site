import { media, siteLinks } from "../content";

export const home = siteLinks.company;
export const game = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/home/?lang=ja`;
export const art = (name: string) => media("embers/" + name + ".webp");
export const goods = "https://asharms.booth.pm/";
export const navigation = [
  { name: "HOME", jp: "ホーム", href: home },
  { name: "NEWS", jp: "お知らせ", href: home + "news/" },
  { name: "PRODUCTS", jp: "作品情報", href: home + "products/" },
  { name: "COMPANY", jp: "会社概要", href: home + "company/" },
  { name: "GALLERY", jp: "ギャラリー", href: home + "gallery/" },
  { name: "GOODS", jp: "グッズ", href: goods },
];

export type Work = {
  id: string;
  name: string;
  genre: string;
  platform: string;
  logo: string;
  hero: string;
  text: string;
  site?: string;
  images: { src: string; label: string; wide?: string }[];
};

export const works: Work[] = [
  {
    id: "ash-arms",
    name: "アッシュアームズ -灰燼戦線-",
    genre: "美少女×ミリタリー　本格シミュレーション",
    platform: "iOS / Android",
    logo: art("title"),
    hero: art("group-wide"),
    text: "戦車や戦闘機の名を持つ少女たち「DOLLS」。彼女たちを率いる代理人として、空と地上の部隊を指揮し、失われた大地を取り戻そう。",
    images: [
      { src: art("battle"), label: "空と地上の戦闘" },
      { src: art("story"), wide: art("story-wide"), label: "物語" },
      { src: art("upgrade"), wide: art("upgrade-wide"), label: "DOLLSの改造" },
    ],
  },
  {
    id: "ash-arms-ii",
    name: "Ash Arms II: The Darkside of the Moon",
    genre: "変形メカ少女 × オンライン協力型TPS",
    platform: "Steam / PC",
    logo: media("logo.png"),
    hero: media("section-kv-5.webp"),
    text: "舞台は月の裏側へ。仲間とともに戦術人形を操り、地上から低空、そして軌道へと戦場を移しながら、月面の最前線に挑む。",
    site: game,
    images: [
      { src: media("ground.jpg"), label: "月面の戦場" },
      { src: media("air.jpg"), label: "低空飛行" },
      { src: media("arsenal.jpg"), label: "格納庫" },
    ],
  },
];

export const gallery = [
  { key: "new-year", label: "2025年 年賀状", description: "アッシュアームズ -灰燼戦線-" },
  { key: "shopping", label: "2.5周年記念イラスト", description: "イラスト　欧泡" },
  { key: "summer", label: "2.5周年記念イラスト", description: "イラスト　ミチハス" },
  { key: "anniversary", label: "2周年記念イラスト", description: "イラスト　山山Puruspa" },
];
