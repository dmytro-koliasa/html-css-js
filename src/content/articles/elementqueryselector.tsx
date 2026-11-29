import CodeBlock from "@/components/CodeBlock";
import type { ArticleData } from "../types";

function Body() {
  return (
    <>
      <section className="article__subsection">
        <h3 className="article__subsection-title">Основная информация</h3>{" "}
        <div className="article__subsection-content">
          <p className="article__subsection-text">
            Метод <strong>element.querySelector()</strong> возвращает{" "}
            <strong>первый элемент, являющийся потомком элемента</strong>, на который применено
            правило указанной группы селекторов.
          </p>{" "}
          <p className="article__subsection-text">
            <strong>Возвращает null если совпадения не найдены</strong>, иначе первый найденный
            элемент.
          </p>
        </div>
      </section>{" "}
      <section className="article__subsection">
        <h3 className="article__subsection-title">Примеры:</h3>{" "}
        <div className="article__subsection-content">
          <CodeBlock>{`const el = document.body.querySelector("style[type='text/css'], style:not([type])");`}</CodeBlock>
          <p className="article__subsection-text">
            Данный пример получает первый элемент style, который не имеет атрибута type или этот
            атрибут равен text/css, в теле (body) HTML документа
          </p>
        </div>
      </section>
    </>
  );
}

export const elementqueryselector: ArticleData = {
  id: "elementqueryselector",
  title: "Element.querySelector()",
  links: [
    {
      href: "https://developer.mozilla.org/ru/docs/Web/API/Element/querySelector",
      label: (
        <>
          Читать про <strong>element.querySelector()</strong> на developer.mozilla.org
        </>
      ),
    },
  ],
  Body,
};
