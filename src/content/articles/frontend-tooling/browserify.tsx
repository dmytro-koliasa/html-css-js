import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Browserify</strong> это <strong>сборщик</strong>: он позволяет писать{" "}
          <strong>require("модуль") в браузере</strong> (формат CommonJS из Node.js), собирая
          зависимости в один файл. Один из первых сборщиков, сейчас почти вытеснен webpack, Rollup и
          Vite.
        </Text>
        <Text>
          <strong>Babel</strong> это <strong>транспайлер</strong>: переписывает синтаксис нового
          JavaScript в старый. <strong>TypeScript</strong> это <strong>язык с типами</strong> и его
          компилятор.
        </Text>
        <Text>
          <strong>Роли разные:</strong> Browserify <strong>склеивает модули</strong>, Babel{" "}
          <strong>меняет синтаксис</strong>, TypeScript{" "}
          <strong>проверяет типы и компилирует</strong>. Их можно использовать вместе: Browserify
          собирает, а Babel или TypeScript подключаются как преобразования.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// cjs.js
var m = require("./cjs-math");
console.log(m.add(1, 2));`}</CodeBlock>
        <CodeBlock lang="bash">{`npx browserify cjs.js -o bundle.js`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingBrowserify: ArticleData = {
  id: "browserify",
  title: "Browserify, Babel и TypeScript",
  links: [readAbout("Browserify", "https://browserify.org/")],
  Body,
};
