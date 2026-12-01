import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>z-index</strong> задаёт порядок слоёв по оси «на зрителя». Работает у{" "}
          <strong>позиционированных</strong> элементов и у элементов flex и grid.
        </Text>
        <Text>
          <strong>Контекст наложения</strong> (stacking context) это группа элементов, которые{" "}
          <strong>сортируются между собой и накладываются как единое целое</strong>.
        </Text>
        <Text>
          <strong>Создают его:</strong> корневой элемент; position relative или absolute с z-index
          не auto; fixed и sticky; opacity меньше 1; transform, scale, rotate, translate, filter,
          backdrop-filter, perspective, clip-path, mask; mix-blend-mode; isolation: isolate;
          contain: layout или paint; container-type; will-change с такими свойствами.
        </Text>
        <Text>
          <strong>Почему не работает:</strong> элемент не позиционирован; или он{" "}
          <strong>заперт в контексте родителя</strong>, который сам лежит ниже соседа.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.header  { position: relative; z-index: 1; }
.content { position: relative; z-index: 2; }

/* внутри .header: даже 9999 не поднимет над .content */
.header .dropdown {
   position: absolute;
   z-index: 9999;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssStackingContext: ArticleData = {
  id: "css-stacking-context",
  title: "z-index и контекст наложения",
  links: [
    readAbout("z-index", "https://developer.mozilla.org/ru/docs/Web/CSS/z-index"),
    readAbout(
      "контекст наложения",
      "https://developer.mozilla.org/ru/docs/Web/CSS/CSS_positioned_layout/Stacking_context",
    ),
  ],
  Body,
};
