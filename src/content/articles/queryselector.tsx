import CodeBlock from "@/components/CodeBlock";
import type { ArticleData } from "../types";

function Body() {
  return (
    <>
      <section className="article__subsection">
        <h3 className="article__subsection-title">Основная информация</h3>{" "}
        <div className="article__subsection-content">
          <p className="article__subsection-text">
            Метод <strong>querySelector()</strong> возвращает{" "}
            <strong>первый элемент документа</strong>, который соответствует указанному селектору
            или группе селекторов. Если совпадений не найдено, возвращает значение{" "}
            <strong>null</strong>.
          </p>{" "}
          <p className="article__subsection-text">
            Если указанный селектор соответствует идентификатору, который неправильно используется
            более одного раза в документе, возвращается первый элемент с этим идентификатором.
          </p>{" "}
          <p className="article__subsection-text">
            Псевдо-элементы CSS никогда не вернут никаких элементов, как указано в API селекторов.
          </p>
        </div>
      </section>{" "}
      <section className="article__subsection">
        <h3 className="article__subsection-title">Примеры:</h3>{" "}
        <div className="article__subsection-content">
          <CodeBlock>{`const el = document.querySelector(".myclass");
   
   const el = document.querySelector("div.user-panel.main input[name=login]");`}</CodeBlock>
        </div>
      </section>
    </>
  );
}

export const queryselector: ArticleData = {
  id: "queryselector",
  title: "Document.querySelector()",
  links: [
    {
      href: "https://developer.mozilla.org/ru/docs/Web/API/Document/querySelector",
      label: (
        <>
          Читать про <strong>document.querySelector()</strong> на developer.mozilla.org
        </>
      ),
    },
  ],
  Body,
};
