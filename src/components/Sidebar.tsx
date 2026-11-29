"use client";

import { useEffect, useState } from "react";
import type { ArticleData } from "@/content/types";

type Props = {
  items: Pick<ArticleData, "id" | "title">[];
};

// На широком экране меню видно всегда, на узком открывается кнопкой
export default function Sidebar({ items }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
        aria-expanded={isOpen}
        aria-controls="sidebar"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="menu-toggle__bar" />
        <span className="menu-toggle__bar" />
        <span className="menu-toggle__bar" />
      </button>
      {isOpen && <div className="menu-overlay" onClick={close} />}
      <aside id="sidebar" className={isOpen ? "sidebar sidebar_open" : "sidebar"}>
        <header className="sidebar__header">
          <h2 className="sidebar__title">Menu</h2>
        </header>
        <nav className="sidebar__menu-wrap">
          <ul className="sidebar__menu-list">
            {items.map(({ id, title }) => (
              <li key={id} className="sidebar__menu-item">
                <a href={`#${id}`} className="sidebar__menu-link" onClick={close}>
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
