import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>header</strong>: вводная часть страницы или раздела. <strong>footer</strong>: его
          «подвал». <strong>nav</strong>: блок навигации.
        </Text>
        <Text>
          <strong>main</strong>: основное содержимое страницы. <strong>aside</strong>: побочное,
          косвенно связанное с окружением.
        </Text>
        <Text>
          <strong>article</strong>: самостоятельный материал, понятный вне страницы (пост, отзыв).{" "}
          <strong>section</strong>: тематический раздел, обычно с заголовком.
        </Text>
        <Text>
          <strong>Практический смысл:</strong> вспомогательные технологии позволяют переходить между
          областями страницы, а код читается без догадок по классам.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<body>
   <header>
      <nav><a href="/">Главная</a></nav>
   </header>
   <main>
      <article>
         <h1>Статья</h1>
         <section>
            <h2>Часть первая</h2>
         </section>
         <footer>Автор: Анна</footer>
      </article>
      <aside>Похожие материалы</aside>
   </main>
   <footer>© 2026</footer>
</body>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const structuralElements: ArticleData = {
  id: "structural-elements",
  title: "Структурные элементы HTML5",
  links: [
    readAbout("section", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/section"),
    readAbout("структурные элементы", "https://html.spec.whatwg.org/multipage/sections.html"),
  ],
  Body,
};
