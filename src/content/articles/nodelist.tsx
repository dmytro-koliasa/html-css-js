import CodeBlock from "@/components/CodeBlock";
import type { ArticleData } from "../types";

function Body() {
  return (
    <>
      <section className="article__subsection">
        <h3 className="article__subsection-title">Основная информация</h3>{" "}
        <div className="article__subsection-content">
          <p className="article__subsection-text">
            Объект <strong>NodeList</strong> — это коллекция узлов, возвращаемая такими методами,
            как <strong>Node.childNodes</strong> и <strong>document.querySelectorAll</strong>.
          </p>{" "}
          <p className="article__subsection-text">
            Несмотря на то, что <strong>NodeList не является массивом</strong> ( Array ), его вполне{" "}
            <strong>возможно перебрать</strong> при помощи метода <strong>forEach()</strong>.{" "}
            <strong>NodeList</strong> также можно <strong>конвертировать в Array</strong> при помощи{" "}
            <strong>Array.from()</strong>
          </p>{" "}
          <p className="article__subsection-text">
            Однако <strong>некоторые старые браузеры</strong> на данный момент все еще{" "}
            <strong>не поддерживают NodeList.forEach()</strong> или <strong>Array.from()</strong>.
            Данные ограничения <strong>можно обойти</strong>, используя{" "}
            <strong>Array.prototype.forEach()</strong>.
          </p>{" "}
          <p className="article__subsection-text">
            В определённых случаях <strong>NodeList</strong> может являться{" "}
            <strong>динамической коллекцией</strong>. Это означает, что любые изменения в DOM тут же
            отражаются на коллекции. Примером подобной коллекции является Node.childNodes.
          </p>{" "}
          <p className="article__subsection-text">
            <strong>В других случаях NodeList является статической коллекцией</strong>. Это
            означает, что любые изменения в DOM не отражаются на его содержании.
            <strong> К примеру, document.querySelectorAll возвращает статический NodeList</strong>.
          </p>
        </div>
      </section>{" "}
      <section className="article__subsection">
        <h3 className="article__subsection-title">Примеры:</h3>{" "}
        <div className="article__subsection-content">
          <CodeBlock>{`var parent = document.getElementById('parent');
var child_nodes = parent.childNodes;
console.log(child_nodes.length); // пусть равно "2"
parent.appendChild(document.createElement('div'));
console.log(child_nodes.length); // выведет "3"`}</CodeBlock>
        </div>
      </section>
    </>
  );
}

export const nodelist: ArticleData = {
  id: "nodelist",
  title: "NodeList",
  links: [
    {
      href: "https://developer.mozilla.org/ru/docs/Web/API/NodeList",
      label: (
        <>
          Читать про <strong>NodeList</strong> на developer.mozilla.org
        </>
      ),
    },
  ],
  Body,
};
