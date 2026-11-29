import CodeBlock from "@/components/CodeBlock";
import type { ArticleData } from "../types";

function Body() {
  return (
    <>
      <section className="article__subsection">
        <h3 className="article__subsection-title">Основная информация</h3>{" "}
        <div className="article__subsection-content">
          <p className="article__subsection-text">
            Метод <strong>element.querySelectorAll()</strong> возвращает{" "}
            <strong>список типа NodeList</strong>, состоящий из{" "}
            <strong>всех элементов, которые являются потомками для элемента</strong>, над которым
            была выполнена функция и удовлетворяющим условию выборки.
          </p>
        </div>
      </section>{" "}
      <section className="article__subsection">
        <h3 className="article__subsection-title">Примеры:</h3>{" "}
        <div className="article__subsection-content">
          <CodeBlock>{`   const el = document.querySelector('#test');
   
   const matches = el.querySelectorAll('div.highlighted > p');`}</CodeBlock>
          <p className="article__subsection-text">
            Этот пример возвращает список всех элементов с тегом p, которые находятся
            непосредственно в элементах-контейнерах с тегом div, имеющих класс 'highlighted',
            которые в свою очередь находятся внутри элемента с идентификатором 'test'
          </p>
        </div>
      </section>
    </>
  );
}

export const elementqueryselectorall: ArticleData = {
  id: "elementqueryselectorall",
  title: "Element.querySelectorAll()",
  links: [
    {
      href: "https://developer.mozilla.org/ru/docs/Web/API/Element/querySelectorAll",
      label: (
        <>
          Читать про <strong>element.querySelectorAll()</strong> на developer.mozilla.org
        </>
      ),
    },
  ],
  Body,
};
