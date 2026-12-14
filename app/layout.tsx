import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./home-hero.css";
import "./showcase.css";
import "./dolls.css";

export const dynamic = "force-static";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Ash Arms II: The Darkside of the Moon | Official Site",
  description:
    "Ash Arms II: The Darkside of the Moon official website. Wishlist now on Steam for PC.",
  applicationName: "Ash Arms II",
  formatDetection: { email: false },
  keywords: ["Ash Arms II", "The Darkside of the Moon", "Steam", "PC", "war game", "mecha"],
  icons: {
    icon: `${assetBasePath}/favicon.png`,
    shortcut: `${assetBasePath}/favicon.png`,
  },
  openGraph: {
    title: "Ash Arms II: The Darkside of the Moon",
    description: "Restart the war on the dark side of the Moon. Wishlist now on Steam for PC.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ash Arms II: The Darkside of the Moon",
    description: "Wishlist now on Steam for PC.",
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
