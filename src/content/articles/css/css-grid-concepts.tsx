import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Понятия:</strong> контейнер и элементы, <strong>линии</strong>,{" "}
          <strong>треки</strong> (строки и колонки), <strong>ячейки</strong>,{" "}
          <strong>области</strong>, промежутки (gap), явная и неявная сетка.
        </Text>
        <Text>
          <strong>Auto-placement:</strong> элементы без заданного места браузер{" "}
          <strong>сам ставит в свободные ячейки</strong> по порядку, по умолчанию построчно.
          Недостающие строки создаются в неявной сетке.
        </Text>
        <Text>
          <strong>grid-auto-flow: dense</strong> заполняет дыры следующими элементами, но меняет
          визуальный порядок.
        </Text>
        <Text>
          <strong>Семантическая сетка:</strong> колонки задаются в CSS на осмысленных классах
          (.article). Разметка чистая, но нужен препроцессор или grid.
        </Text>
        <Text>
          <strong>Несемантическая:</strong> в разметке служебные классы (col-md-4). Быстро и
          наглядно, но оформление смешано с разметкой.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.gallery {
   display: grid;
   grid-template-columns: repeat(3, 1fr);
   grid-auto-rows: 120px;       /* высота неявных строк */
   grid-auto-flow: row dense;
}

.gallery .wide {
   grid-column: span 2;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssGridConcepts: ArticleData = {
  id: "css-grid-concepts",
  title: "Понятия Grid и auto-placement",
  links: [
    readAbout(
      "основные понятия",
      "https://developer.mozilla.org/ru/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout",
    ),
    readAbout(
      "авторазмещение",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Auto-placement",
    ),
  ],
  Body,
};
