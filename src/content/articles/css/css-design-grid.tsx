import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Дизайн-сетка</strong> это система{" "}
          <strong>колонок, отступов между ними (gutters) и полей</strong>, по которой располагают
          элементы макета.
        </Text>
        <Text>
          <strong>Зачем:</strong> единые выравнивание и ритм, предсказуемое поведение на разных
          экранах, общий язык дизайнера и разработчика.
        </Text>
        <Text>
          Самый известный вариант это <strong>12 колонок</strong>: их удобно делить на 2, 3, 4 и 6
          частей.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.grid {
   display: grid;
   grid-template-columns: repeat(12, 1fr);
   gap: 16px;
}

.main  { grid-column: span 8; }
.aside { grid-column: span 4; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssDesignGrid: ArticleData = {
  id: "css-design-grid",
  title: "Дизайн-сетка",
  links: [readAbout("сетки", "https://developer.mozilla.org/ru/docs/Learn/CSS/CSS_layout/Grids")],
  Body,
};
