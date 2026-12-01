import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Sass-переменные</strong> существуют <strong>только при компиляции</strong>: в
          готовом CSS остаются подставленные значения.
        </Text>
        <Text>
          <strong>CSS-переменные</strong> (--name) живут <strong>в браузере</strong>: каскадируются,
          наследуются, их можно <strong>менять в JavaScript</strong> и в media queries без
          пересборки.
        </Text>
        <Text>
          <strong>Sass умеет</strong> вычисления на этапе сборки: циклы, условия, генерацию классов.{" "}
          <strong>CSS</strong> нет, но есть calc().
        </Text>
        <Text>
          Часто используют <strong>вместе</strong>: токены дизайн-системы в CSS-переменных, а Sass
          для генерации и вычислений.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`$gap: 16px;                     // исчезнет после компиляции

:root {
   --color-bg: white;
}

@media (prefers-color-scheme: dark) {
   :root { --color-bg: black; } // меняется на лету
}

.card {
   padding: $gap;
   background: var(--color-bg);
}`}</CodeBlock>
        <CodeBlock lang="css">{`:root { --color-bg: white; }
@media (prefers-color-scheme: dark) {
   :root { --color-bg: black; }
}
.card { padding: 16px; background: var(--color-bg); }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassVsCssVariables: ArticleData = {
  id: "sass-vs-css-variables",
  title: "Переменные Sass и CSS",
  links: [
    readAbout(
      "пользовательские свойства",
      "https://developer.mozilla.org/ru/docs/Web/CSS/Using_CSS_custom_properties",
    ),
  ],
  Body,
};
