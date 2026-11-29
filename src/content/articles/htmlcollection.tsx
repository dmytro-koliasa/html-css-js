import type { ArticleData } from "../types";

function Body() {
  return (
    <>
      <section className="article__subsection">
        <h3 className="article__subsection-title">Основная информация</h3>{" "}
        <div className="article__subsection-content">
          <p className="article__subsection-text">
            <strong>HTMLCollection</strong>, хранящая элементы DOM, является{" "}
            <strong>динамической</strong>.{" "}
            <strong>
              При изменении документа она моментально отражает все произведённые изменения
            </strong>
            .
          </p>
        </div>
      </section>
    </>
  );
}

export const htmlcollection: ArticleData = {
  id: "htmlcollection",
  title: "HTMLCollection",
  links: [
    {
      href: "https://developer.mozilla.org/ru/docs/Web/API/HTMLCollection",
      label: (
        <>
          Читать про <strong>HTMLCollection</strong> на developer.mozilla.org
        </>
      ),
    },
  ],
  Body,
};
