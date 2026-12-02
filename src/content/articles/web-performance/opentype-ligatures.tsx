import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Выносной элемент (ascender)</strong> это часть строчной буквы,{" "}
          <strong>поднимающаяся выше x-height</strong> (b, d, h, k, l). Часть, уходящая{" "}
          <strong>ниже базовой линии</strong>, называется <strong>descender</strong> (p, g, y).
        </Text>
        <Text>
          <strong>Лигатура</strong> это <strong>одна глиф-замена для сочетания букв</strong>,
          например fi или fl, чтобы они не наезжали друг на друга.
        </Text>
        <Text>
          <strong>Возможности OpenType в CSS:</strong> <strong>font-variant-ligatures</strong>,{" "}
          <strong>font-kerning</strong> (кернинг), <strong>font-variant-numeric</strong>{" "}
          (tabular-nums, oldstyle-nums), <strong>font-variant-caps</strong> (small-caps),{" "}
          <strong>font-feature-settings</strong> (любая функция по тегу, например "ss01").
        </Text>
        <Text>
          <strong>Переменные шрифты</strong> настраиваются отдельным свойством{" "}
          <strong>font-variation-settings</strong> (оси веса, ширины).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.table-cell {
   font-variant-numeric: tabular-nums;      /* цифры одной ширины */
}

.heading {
   font-variant-caps: small-caps;
   font-variant-ligatures: common-ligatures;
}

.fancy {
   font-feature-settings: "ss01" 1, "kern" 1;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceOpentypeLigatures: ArticleData = {
  id: "opentype-ligatures",
  title: "Выносные элементы, лигатуры и возможности OpenType",
  links: [
    readAbout(
      "OpenType в CSS",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fonts/OpenType_fonts_guide",
    ),
  ],
  Body,
};
