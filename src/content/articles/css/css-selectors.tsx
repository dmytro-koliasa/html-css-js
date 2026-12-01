import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Простые:</strong> универсальный (*), по тегу, по классу, по id, по атрибуту.
        </Text>
        <Text>
          <strong>Комбинаторы:</strong> потомок (пробел), прямой потомок (&gt;), следующий сосед
          (+), все последующие соседи (~).
        </Text>
        <Text>
          <strong>Псевдоклассы</strong> выбирают элемент по состоянию или положению,{" "}
          <strong>псевдоэлементы</strong> выбирают часть элемента.
        </Text>
        <Text>
          Селекторы через запятую образуют <strong>список</strong>: правило действует на все
          перечисленные.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`* { }                 /* все элементы */
li { }                /* тег */
.menu { }             /* класс */
#header { }           /* id */
[disabled] { }        /* атрибут */

nav a { }             /* ссылки на любой глубине внутри nav */
ul > li { }           /* только прямые дети */
h2 + p { }            /* абзац сразу после h2 */
h2 ~ p { }            /* все абзацы после h2 на том же уровне */

a:hover { }           /* псевдокласс */
p::first-line { }     /* псевдоэлемент */
h1, h2 { }            /* список селекторов */`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssSelectors: ArticleData = {
  id: "css-selectors",
  title: "Типы селекторов",
  links: [readAbout("селекторы", "https://developer.mozilla.org/ru/docs/Web/CSS/CSS_selectors")],
  Body,
};
