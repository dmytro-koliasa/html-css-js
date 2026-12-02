import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Минификация</strong> уменьшает файл ещё до сжатия,{" "}
          <strong>убирая пробелы и комментарии</strong>. Минифицированный код{" "}
          <strong>после сжатия всё равно меньше</strong>, хотя выигрыш от минификации после gzip
          меньше, чем без него.
        </Text>
        <Text>
          <strong>Обфускация</strong> заменяет имена короткими бессмысленными. Это{" "}
          <strong>сокращает размер</strong>, но <strong>уменьшает повторяемость</strong> (разные
          имена вместо одного длинного, повторяющегося), и сжимается хуже. Может ещё и усложнять код
          дополнительными вставками, тогда файл вырастает.
        </Text>
        <Text>
          <strong>Итог:</strong> лучший результат даёт сочетание{" "}
          <strong>минификации и сжатия</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`app.js        100 КБ
app.min.js     60 КБ   (минификация)
app.min.js.gz  18 КБ   (минификация и gzip), примерно, зависит от кода`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceMinifyAndCompression: ArticleData = {
  id: "minify-and-compression",
  title: "Минификация, обфускация и сжатие",
  links: [
    readAbout("минификация", "https://developer.mozilla.org/en-US/docs/Glossary/Minification"),
  ],
  Body,
};
