import type { Metadata, Viewport } from "next";
import { steamWishlistOpen } from "./content";
import "./globals.css";
import "./home-hero.css";
import "./showcase.css";
import "./dolls.css";

export const dynamic = "force-static";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const wishlistNotice = steamWishlistOpen ? " Wishlist now on Steam for PC." : "";
const socialDescription = "Restart the war on the dark side of the Moon." + wishlistNotice;

export const metadata: Metadata = {
  title: "Ash Arms II: The Darkside of the Moon | Official Site",
  description: "Ash Arms II: The Darkside of the Moon official website." + wishlistNotice,
  applicationName: "Ash Arms II",
  formatDetection: { email: false },
  keywords: ["Ash Arms II", "The Darkside of the Moon", "Steam", "PC", "war game", "mecha"],
  icons: {
    icon: `${assetBasePath}/favicon.png`,
    shortcut: `${assetBasePath}/favicon.png`,
  },
  openGraph: {
    title: "Ash Arms II: The Darkside of the Moon",
    description: socialDescription,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ash Arms II: The Darkside of the Moon",
    description: socialDescription,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#03070b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
