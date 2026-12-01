import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>PostCSS</strong> это инструмент для{" "}
          <strong>преобразования CSS с помощью JavaScript-плагинов</strong>.
        </Text>
        <Text>
          <strong>Как работает:</strong> разбирает CSS в{" "}
          <strong>синтаксическое дерево (AST)</strong>, плагины по очереди его меняют, затем дерево
          превращается обратно в CSS.
        </Text>
        <Text>
          <strong>Сам по себе ничего не делает</strong>: возможности дают плагины.
        </Text>
        <Text>
          <strong>Построены на PostCSS:</strong> Autoprefixer, Stylelint, cssnano, CSS Modules.
        </Text>
        <Text>
          <strong>Sass он не заменяет и не компилирует</strong>, но плагины (postcss-nested,
          postcss-simple-vars) дают похожие возможности.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// postcss.config.js
module.exports = {
   plugins: [
      require('autoprefixer'),
      require('cssnano'),
   ],
};`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingPostcss: ArticleData = {
  id: "postcss",
  title: "PostCSS",
  links: [
    readAbout("PostCSS", "https://postcss.org/"),
    readAbout("репозиторий PostCSS", "https://github.com/postcss/postcss"),
  ],
  Body,
};
