import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Sass</strong> это препроцессор CSS: язык, который компилируется в обычный CSS.
        </Text>
        <Text>
          <strong>SCSS</strong> это синтаксис Sass, <strong>совместимый с CSS</strong>: за
          небольшими исключениями любой корректный CSS уже верный SCSS. Использует фигурные скобки и
          точки с запятой, файлы <strong>.scss</strong>.
        </Text>
        <Text>
          <strong>Синтаксис с отступами</strong> (исторический, файлы <strong>.sass</strong>): без
          скобок и точек с запятой, блоки определяются отступами.
        </Text>
        <Text>
          Возможности <strong>одинаковые</strong>, различается только запись. Сегодня обычно пишут
          на SCSS.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`// SCSS
.button {
   color: white;
   &:hover { color: gold; }
}`}</CodeBlock>
        <CodeBlock lang="sass">{`// синтаксис с отступами
.button
   color: white
   &:hover
      color: gold`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingScssVsSass: ArticleData = {
  id: "scss-vs-sass",
  title: "SCSS и SASS",
  links: [readAbout("синтаксис Sass", "https://sass-lang.com/documentation/syntax/")],
  Body,
};
