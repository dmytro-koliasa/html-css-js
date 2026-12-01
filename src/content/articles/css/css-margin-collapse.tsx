import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Margin collapsing:</strong> соседние <strong>вертикальные</strong> margin блоков
          объединяются в один, равный <strong>большему</strong>, а не сумме.
        </Text>
        <Text>
          <strong>Когда:</strong> между соседними блоками; между родителем и первым или последним
          ребёнком, если их не разделяют border, padding или содержимое; у пустого блока.
        </Text>
        <Text>
          <strong>Зачем:</strong> чтобы расстояние между абзацами было одинаковым и не удваивалось.
        </Text>
        <Text>
          Если один отступ отрицательный, он вычитается из положительного; если оба отрицательные,
          берётся больший по модулю.
        </Text>
        <Text>
          <strong>Не схлопываются</strong> горизонтальные отступы, отступы flex- и grid-элементов,
          float и абсолютно позиционированных элементов, а также отступы элемента, создающего BFC, с
          отступами его детей.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.first  { margin-bottom: 30px; }
.second { margin-top: 20px; }    /* между блоками 30px, а не 50px */`}</CodeBlock>
        <CodeBlock lang="css">{`.parent {
   display: flow-root;   /* margin ребёнка не «вылезет» наружу */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssMarginCollapse: ArticleData = {
  id: "css-margin-collapse",
  title: "Схлопывание отступов",
  links: [
    readAbout(
      "схлопывание margin",
      "https://developer.mozilla.org/ru/docs/Web/CSS/CSS_box_model/Mastering_margin_collapsing",
    ),
  ],
  Body,
};
