import type { ArticleData } from "@/content/types";

type Props = Pick<ArticleData, "id" | "title" | "links"> & {
  children: React.ReactNode;
};

export default function Article({ id, title, links, children }: Props) {
  return (
    <article id={id} className="article">
      <h2 className="article__title">{title}</h2>
      <section className="article__content">
        {children}
        <aside className="article__links">
          <h3 className="article__links-title">Ссылки</h3>
          <div className="article__links-content">
            {links.map(({ href, label }) => (
              <p key={href} className="article__links-text">
                <a href={href} target="_blank" className="article__link">
                  {label}
                </a>
              </p>
            ))}
          </div>
        </aside>
      </section>
    </article>
  );
}
