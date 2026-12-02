import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>HTTP/1.1:</strong> лучше <strong>склеивать</strong> файлы, чтобы уменьшить число
          запросов.
        </Text>
        <Text>
          <strong>HTTP/2:</strong> мультиплексирование снижает потребность в склейке. Выгодно{" "}
          <strong>разбивать на части</strong>: общий код кешируется отдельно, а при изменении одного
          модуля перезагружается только он. Но сотни крошечных файлов тоже плохо: сжатие хуже,
          накладные расходы.
        </Text>
        <Text>
          <strong>Золотая середина:</strong> <strong>несколько разумных бандлов</strong> (общий, по
          страницам) и <strong>code splitting</strong>.
        </Text>
        <Text>
          <strong>Инструменты:</strong> сборщики <strong>Vite, webpack, Rollup, esbuild</strong>;
          минификаторы <strong>terser</strong> и <strong>cssnano</strong>; сжатие{" "}
          <strong>gzip и Brotli</strong>; <strong>PurgeCSS</strong> для лишнего CSS.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: динамический импорт создаёт отдельный файл
const { renderChart } = await import("./chart.js");`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceOneFileVsMany: ArticleData = {
  id: "one-file-vs-many",
  title: "Один файл или несколько",
  links: [
    readAbout(
      "code splitting",
      "https://web.dev/articles/reduce-javascript-payloads-with-code-splitting",
    ),
  ],
  Body,
};
