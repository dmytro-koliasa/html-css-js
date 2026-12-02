import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Компрессор (минификатор)</strong> это инструмент, который{" "}
          <strong>уменьшает размер кода</strong>: убирает пробелы и комментарии,{" "}
          <strong>сокращает имена переменных</strong>, упрощает выражения и удаляет недостижимый
          код.
        </Text>
        <Text>
          <strong>Примеры:</strong> <strong>Terser</strong>, <strong>esbuild</strong>,{" "}
          <strong>SWC</strong> для JavaScript, <strong>cssnano</strong> для CSS,{" "}
          <strong>html-minifier-terser</strong> для HTML.
        </Text>
        <Text>
          <strong>Зачем:</strong> <strong>меньше байт</strong>, быстрее загрузка и разбор, лучше
          метрики производительности. Важно особенно на мобильных сетях.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`npx terser app.js -c -m -o app.min.js`}</CodeBlock>
        <CodeBlock>{`// до
function add(first, second) {
   // сумма
   const result = first + second;
   return result;
}
console.log(add(1, 2));

// после (проверено)
function add(d,n){return d+n}console.log(add(1,2));`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingMinifier: ArticleData = {
  id: "minifier",
  title: "Минификатор кода",
  links: [
    readAbout("минификация", "https://developer.mozilla.org/en-US/docs/Glossary/Minification"),
    readAbout("Terser", "https://terser.org/"),
  ],
  Body,
};
