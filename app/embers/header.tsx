"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { art, home, goods, navigation } from "./data";
import { Arrow } from "./elements";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.documentElement.lang = "ja";
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && toggle.current?.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.current.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, []);

  return <header className="ec-header" onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
  }}>
    <a className="ec-brand" href={home}>
      <img src={art("brand")} width="70" height="70" alt="" />株式会社EMBERS
    </a>
    <button className="ec-toggle" type="button" ref={toggle} aria-controls="ec-menu" aria-expanded={open}
      aria-label={open ? "メニューを閉じる" : "メニューを開く"} onClick={() => setOpen(!open)}>
      <span /><span />
    </button>
    <nav className="ec-nav" id="ec-menu" aria-label="メインメニュー" data-open={open}>
      {navigation.map(({ name, jp, href }) =>
        <a key={name} href={href} onClick={() => setOpen(false)}
          aria-current={path && href.endsWith(path.replace(/\/?$/, "/")) ? "page" : undefined}
          {...(href === goods ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          <strong lang="en">{name}{href === goods && <Arrow direction="out" />}</strong>
          <small>{jp}</small>
        </a>)}
    </nav>
  </header>;
}
