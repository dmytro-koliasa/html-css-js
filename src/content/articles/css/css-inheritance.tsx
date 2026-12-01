import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Наследование:</strong> если для элемента значение свойства не задано, наследуемое
          свойство <strong>берётся от родителя</strong>, а ненаследуемое получает начальное
          значение.
        </Text>
        <Text>
          <strong>Принцип в двух словах:</strong> обычно наследуется{" "}
          <strong>оформление текста</strong>, а свойства <strong>блока</strong> нет.
        </Text>
        <Text>
          <strong>Наследуются:</strong> color, font-family, font-size, font-weight, line-height,
          letter-spacing, text-align, text-transform, white-space, visibility, cursor, list-style,
          border-collapse.
        </Text>
        <Text>
          <strong>Не наследуются:</strong> margin, padding, border, width, height, background,
          display, position, overflow, z-index, opacity.
        </Text>
        <Text>
          Любое свойство можно заставить наследоваться значением <strong>inherit</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.card {
   color: navy;              /* перейдёт на текст внутри */
   border: 1px solid;        /* у потомков рамки не будет */
}

button {
   font: inherit;            /* кнопки не берут шрифт сами */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssInheritance: ArticleData = {
  id: "css-inheritance",
  title: "Наследование",
  links: [readAbout("наследование", "https://developer.mozilla.org/ru/docs/Web/CSS/inheritance")],
  Body,
};
