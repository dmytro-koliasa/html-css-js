import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>CSS Grid</strong> это <strong>механизм браузера</strong> для двумерной раскладки.
        </Text>
        <Text>
          <strong>Сетки фреймворков</strong> (Bootstrap, Foundation, Susy) это{" "}
          <strong>готовые наборы классов или функций</strong>, реализующие дизайн-сетку поверх CSS:
          на flex, float или grid.
        </Text>
        <Text>
          <strong>Фреймворк</strong> даёт готовые колонки, брейкпоинты и единые правила, но
          добавляет вес и классы в разметку.
        </Text>
        <Text>
          <strong>CSS Grid</strong> не требует зависимостей, умеет произвольные колонки и строки, но
          договорённости о сетке нужно описать самому.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- Bootstrap -->
<div class="row">
   <main class="col-md-8">Текст</main>
   <aside class="col-md-4">Меню</aside>
</div>`}</CodeBlock>
        <CodeBlock lang="css">{`/* CSS Grid */
.row {
   display: grid;
   grid-template-columns: 2fr 1fr;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssGridVsFrameworks: ArticleData = {
  id: "css-grid-vs-frameworks",
  title: "CSS Grid и сетки фреймворков",
  links: [
    readAbout("grid", "https://developer.mozilla.org/ru/docs/Web/CSS/CSS_grid_layout"),
    readAbout("сетку Bootstrap", "https://getbootstrap.com/docs/5.3/layout/grid/"),
  ],
  Body,
};
