import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>column-count</strong> или <strong>column-width</strong> разбивают{" "}
          <strong>поток содержимого на колонки</strong>, как в газете. Расстояние задаёт column-gap.
        </Text>
        <Text>
          <strong>Плюсы:</strong> текст перетекает сам, колонки выравниваются по высоте, легко
          сделать адаптивно.
        </Text>
        <Text>
          <strong>Минусы:</strong> порядок идёт <strong>сверху вниз по колонкам</strong>, блоки
          могут разрываться, длинные колонки заставляют листать вверх и вниз, управлять положением
          отдельных элементов почти нельзя.
        </Text>
        <Text>Подходит для текста и списков, но не для макета страницы.</Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.text {
   column-width: 250px;
   column-gap: 32px;
   column-rule: 1px solid #ccc;
}

.text h2 { column-span: all; }          /* на всю ширину */
.text figure { break-inside: avoid; }   /* не разрывать */`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssColumns: ArticleData = {
  id: "css-columns",
  title: "Колонки CSS",
  links: [
    readAbout(
      "многоколоночную раскладку",
      "https://developer.mozilla.org/ru/docs/Web/CSS/Guides/Multicol_layout/Using",
    ),
  ],
  Body,
};
