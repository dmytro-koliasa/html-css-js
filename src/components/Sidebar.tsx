"use client";

import { useEffect, useState } from "react";
import AccordionSection from "@/components/AccordionSection";
import { useActiveArticle } from "@/hooks/useActiveArticle";
import type { ArticleData } from "@/content/types";

type Props = {
  /** Адрес открытой страницы раздела */
  currentHref: string;
  sections: {
    title: string;
    href: string;
    items: Pick<ArticleData, "id" | "title">[];
  }[];
};

// Обычные ссылки <a> не знают о basePath (подпапка на GitHub Pages), поэтому добавляем его сами
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// На широком экране меню видно всегда, на узком открывается кнопкой
export default function Sidebar({ currentHref, sections }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  // следим только за статьями открытой страницы
  const currentItems = sections.find((section) => section.href === currentHref)?.items ?? [];
  const activeId = useActiveArticle(currentItems.map((item) => item.id));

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
          {sections.map((section) => {
            const isCurrent = section.href === currentHref;

            return (
              <AccordionSection
                key={section.title}
                title={section.title}
                group="menu"
                defaultOpen={isCurrent}
                active={isCurrent && section.items.length > 0}
              >
                {section.items.length ? (
                  <ul className="sidebar__menu-list">
                    {section.items.map(({ id, title }) => {
                      const isActive = isCurrent && id === activeId;
                      return (
                        <li
                          key={id}
                          className={
                            isActive
                              ? "sidebar__menu-item sidebar__menu-item_active"
                              : "sidebar__menu-item"
                          }
                        >
                          {/* обычные ссылки: с next/link кнопка «Назад» ломалась после перехода по якорю */}
                          <a
                            href={isCurrent ? `#${id}` : `${basePath}${section.href}#${id}`}
                            className="sidebar__menu-link"
                            aria-current={isActive ? "location" : undefined}
                            onClick={close}
                          >
                            {title}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="sidebar__empty">Пока нет вопросов</p>
                )}
              </AccordionSection>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
