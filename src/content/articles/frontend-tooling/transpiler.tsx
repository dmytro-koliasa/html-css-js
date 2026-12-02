import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Транспайлер</strong> (source-to-source compiler) это инструмент, который{" "}
          <strong>переводит код на одном языке или версии в другой того же уровня</strong>:
          например, современный JavaScript в старый или TypeScript в JavaScript.
        </Text>
        <Text>
          <strong>Отличие от компилятора:</strong> обычный компилятор переводит в низкоуровневый код
          (машинный), транспайлер оставляет код читаемым.
        </Text>
        <Text>
          <strong>Примеры:</strong> <strong>Babel</strong>, <strong>TypeScript</strong>, компилятор
          Sass (в CSS).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// до (ES2015+)
const double = (n) => n * 2;`}</CodeBlock>
        <CodeBlock>{`// после (Babel, цель ES5)
var double = function double(n) {
   return n * 2;
};`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingTranspiler: ArticleData = {
  id: "transpiler",
  title: "Транспайлер",
  links: [readAbout("Babel", "https://babeljs.io/")],
  Body,
};
