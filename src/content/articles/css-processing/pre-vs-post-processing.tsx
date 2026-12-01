import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Препроцессор</strong> (Sass, Less) принимает <strong>код на своём языке</strong> с
          переменными, вложенностью и миксинами и <strong>компилирует его в CSS</strong>.
        </Text>
        <Text>
          <strong>Постпроцессор</strong> (PostCSS) принимает <strong>уже готовый CSS</strong> и{" "}
          <strong>преобразует его</strong>: добавляет префиксы, минифицирует, заменяет новые
          возможности на совместимые.
        </Text>
        <Text>
          <strong>Порядок в сборке:</strong> сначала препроцессор, потом постпроцессор.
        </Text>
        <Text>
          Их можно <strong>совмещать</strong>: Sass для написания кода, PostCSS для автоматической
          доработки результата.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`style.scss  →  Sass  →  style.css  →  PostCSS (autoprefixer, cssnano)  →  style.min.css`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingPreVsPostProcessing: ArticleData = {
  id: "pre-vs-post-processing",
  title: "Пре- и постпроцессинг",
  links: [
    readAbout("PostCSS", "https://postcss.org/"),
    readAbout("Sass", "https://sass-lang.com/documentation/"),
  ],
  Body,
};
