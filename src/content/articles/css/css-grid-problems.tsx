import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Проценты и отступы:</strong> колонки по 25% плюс margin уже не помещаются в
          строку. Нужны calc() или padding вместе с box-sizing: border-box.
        </Text>
        <Text>
          <strong>Крайние отступы:</strong> лишний margin у первой и последней колонки приходилось
          гасить отрицательным margin у ряда.
        </Text>
        <Text>
          <strong>Дробные пиксели:</strong> проценты округляются, и колонки расходятся на 1px.
        </Text>
        <Text>
          <strong>Адаптивность:</strong> для каждой ширины экрана нужны свои правила и media
          queries.
        </Text>
        <Text>
          <strong>Высота колонок</strong> в сетках на float получается разной.
        </Text>
        <Text>
          <strong>Сейчас</strong> большинство этих проблем решают <strong>gap</strong>, единица{" "}
          <strong>fr</strong>, flex и grid.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* старый способ */
.column {
   float: left;
   width: calc(25% - 15px);
   margin-right: 20px;
}
.column:nth-child(4n) {
   margin-right: 0;
}

/* сейчас */
.grid {
   display: grid;
   grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
   gap: 20px;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssGridProblems: ArticleData = {
  id: "css-grid-problems",
  title: "Проблемы реализации сеток",
  links: [
    readAbout("box-sizing", "https://developer.mozilla.org/ru/docs/Web/CSS/box-sizing"),
    readAbout("gap", "https://developer.mozilla.org/ru/docs/Web/CSS/gap"),
  ],
  Body,
};
