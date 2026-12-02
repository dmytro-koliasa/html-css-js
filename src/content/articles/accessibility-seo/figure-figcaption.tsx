import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>figcaption</strong> это <strong>подпись к figure</strong>: браузер и скринридер
          связывают их автоматически, и подпись становится <strong>доступным названием</strong>{" "}
          фигуры.
        </Text>
        <Text>
          <strong>Не заменяет alt:</strong> у картинки внутри всё равно нужен свой alt, который
          описывает <strong>изображение</strong>, а подпись описывает смысл или источник. Не
          повторяйте один текст.
        </Text>
        <Text>
          Если подписи нет, у figure можно задать <strong>aria-label</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<figure>
   <img src="graph.png" alt="Линейный график: выручка растёт с января по июнь">
   <figcaption>Рис. 1. Выручка за полугодие</figcaption>
</figure>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoFigureFigcaption: ArticleData = {
  id: "figure-figcaption",
  title: "figure и figcaption",
  links: [
    readAbout(
      "figure",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/figure",
    ),
  ],
  Body,
};
