import type { ArticleData } from "@/content/types";

export default function Sidebar({ items }: { items: ArticleData[] }) {
  return (
    <aside className="sidebar">
      <header className="sidebar__header">
        <h2 className="sidebar__title">Menu</h2>
      </header>
      <nav className="sidebar__menu-wrap">
        <ul className="sidebar__menu-list">
          {items.map(({ id, title }) => (
            <li key={id} className="sidebar__menu-item">
              <a href={`#${id}`} className="sidebar__menu-link">
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
