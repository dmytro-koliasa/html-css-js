import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Что быстрее:</strong> при <strong>тысячах</strong> динамических объектов (игры,
          графики, частицы) <strong>canvas быстрее</strong>: нет раскладки и стилей для каждого
          элемента. Для интерфейса из десятков элементов DOM удобнее и не медленнее.
        </Text>
        <Text>
          <strong>Минусы canvas:</strong> <strong>нет доступности</strong> (внутри только пиксели,
          скринридер ничего не видит), текст нельзя выделить и найти, <strong>плохо для SEO</strong>
          , нет событий на отдельных фигурах, ручная работа с адаптивностью и плотностью пикселей.
        </Text>
        <Text>
          <strong>Что делать:</strong> добавлять{" "}
          <strong>запасное содержимое внутри тега canvas</strong>, aria-label и role, дублировать
          важную информацию в DOM.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<canvas id="chart" width="300" height="150" role="img" aria-label="График продаж за год">
   <p>Продажи выросли с 10 до 40 тысяч.</p>
</canvas>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiCanvasDomPerformance: ArticleData = {
  id: "canvas-dom-performance",
  title: "Canvas или DOM и доступность",
  links: [
    readAbout(
      "доступность canvas",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/canvas",
    ),
  ],
  Body,
};
