import CodeBlock from "@/components/CodeBlock";
import type { ArticleData } from "../types";

function Body() {
  return (
    <>
      <section className="article__subsection">
        <h3 className="article__subsection-title">Основная информация</h3>{" "}
        <div className="article__subsection-content">
          <p className="article__subsection-text">
            Метод <strong>querySelectorAll()</strong> Document возвращает{" "}
            <strong>статический (не динамический)</strong> NodeList,{" "}
            <strong>содержащий все найденные элементы</strong> документа, которые соответствуют
            указанному селектору.
          </p>{" "}
          <p className="article__subsection-text">
            <i>
              Статическая коллекция означает что любые изменения в DOM не отражаются на его
              содержании.
            </i>
          </p>{" "}
          <p className="article__subsection-text">
            <strong>Объект NodeList</strong> — это коллекция узлов, возвращаемая такими методами,
            как <strong>Node.childNodes</strong> и <strong>document.querySelectorAll</strong>.
          </p>{" "}
          <p className="article__subsection-text">
            Несмотря на то, что <strong>NodeList не является массивом</strong> ( Array ),{" "}
            <strong>его вполне возможно перебрать</strong> при помощи метода{" "}
            <strong>forEach()</strong>. NodeList также можно конвертировать в Array при помощи{" "}
            <strong>Array.from()</strong>
          </p>{" "}
          <p className="article__subsection-text">
            Однако <strong>некоторые старые браузеры</strong> на данный момент все еще{" "}
            <strong>не поддерживают NodeList.forEach()</strong> или <strong>Array.from()</strong>.
            Данные ограничения можно обойти, используя <strong>Array.prototype.forEach()</strong>
          </p>{" "}
          <p className="article__subsection-text">
            В определённых случаях <strong>NodeList</strong> может являться{" "}
            <strong>динамической коллекцией</strong>. Это означает, что любые изменения в DOM тут же
            отражаются на коллекции. <strong>Примером</strong> подобной коллекции является{" "}
            <strong>Node.childNodes</strong>
          </p>{" "}
          <p className="article__subsection-text">
            В других случаях <strong>NodeList</strong> является{" "}
            <strong>статической коллекцией</strong>. Это означает, что любые изменения в DOM не
            отражаются на его содержании. К примеру,{" "}
            <strong>document.querySelectorAll возвращает статический NodeList</strong>.
          </p>{" "}
          <p className="article__subsection-text">
            <strong>Примечание:</strong> Если в строке selectors содержатся CSS псевдоэлементы, то
            возвращаемый список будет всегда пуст.
          </p>
        </div>
      </section>{" "}
      <section className="article__subsection">
        <h3 className="article__subsection-title">Примеры:</h3>{" "}
        <div className="article__subsection-content">
          <CodeBlock>{`const matches = document.querySelectorAll("div.note, div.alert");`}</CodeBlock>
          <CodeBlock>{`   matches.forEach(function(item) {
      // do something
   });`}</CodeBlock>
          <CodeBlock lang="jsx">{`   <div class="outer">
      <div class="select">
         <div class="inner">
         </div>
      </div>
   </div>
   
   const select = document.querySelector('.select');
   const inner = select.querySelectorAll('.outer .inner');
   inner.length; // 1, не 0!`}</CodeBlock>
          <p className="article__subsection-text">
            ".inner" был всё равно найден, хотя .outer не является потомком элемента в котором
            происходил поиск (".select"). По-умолчанию, querySelectorAll() проверяет только
            последний элемент без учёта контекста.
          </p>
        </div>
      </section>
    </>
  );
}

export const queryselectorall: ArticleData = {
  id: "queryselectorall",
  title: "Document.querySelectorAll()",
  links: [
    {
      href: "https://developer.mozilla.org/ru/docs/Web/API/Document/querySelectorAll",
      label: (
        <>
          Читать про <strong>document.querySelectorAll()</strong> на developer.mozilla.org
        </>
      ),
    },
  ],
  Body,
};
