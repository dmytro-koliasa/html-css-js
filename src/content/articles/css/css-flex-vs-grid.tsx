import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Flexbox одномерный:</strong> раскладывает элементы вдоль{" "}
          <strong>одной оси</strong>, строки или колонки.
        </Text>
        <Text>
          <strong>Grid двумерный:</strong> одновременно управляет{" "}
          <strong>строками и колонками</strong>.
        </Text>
        <Text>
          Во flex размеры во многом определяет <strong>содержимое</strong>, в grid сначала задают{" "}
          <strong>сетку</strong>, а потом расставляют по ней элементы.
        </Text>
        <Text>
          <strong>Flex</strong> удобен для меню, панелей кнопок, выравнивания. <strong>Grid</strong>{" "}
          для макета страницы и карточек. Их часто сочетают.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.toolbar {
   display: flex;
   justify-content: space-between;
   align-items: center;
}

.layout {
   display: grid;
   grid-template: "header header" 60px
                  "menu   main"   1fr
                  / 240px  1fr;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssFlexVsGrid: ArticleData = {
  id: "css-flex-vs-grid",
  title: "Flexbox и Grid",
  links: [
    readAbout(
      "flexbox",
      "https://developer.mozilla.org/ru/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox",
    ),
    readAbout("grid", "https://developer.mozilla.org/ru/docs/Web/CSS/CSS_grid_layout"),
  ],
  Body,
};
