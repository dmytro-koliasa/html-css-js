import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Gulp</strong> это task runner, где{" "}
          <strong>задачи пишутся кодом (JavaScript)</strong> и работают с <strong>потоками</strong>:
          файлы читаются, проходят цепочку обработчиков в памяти и записываются.
        </Text>
        <Text>
          <strong>Отличия от Grunt:</strong> <strong>код вместо конфигурации</strong> (гибче и
          нагляднее), <strong>потоки в памяти</strong> вместо временных файлов (быстрее),{" "}
          <strong>меньше настроек</strong> (плагин делает одну вещь), встроенные{" "}
          <strong>series</strong> и <strong>parallel</strong> для порядка задач.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// Gulp: цепочка читается как конвейер
const { src, dest } = require("gulp");

function styles() {
   return src("src/*.scss").pipe(sass()).pipe(dest("dist"));
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingGulpVsGrunt: ArticleData = {
  id: "gulp-vs-grunt",
  title: "Gulp и его отличие от Grunt",
  links: [readAbout("Gulp", "https://gulpjs.com/docs/en/getting-started/quick-start")],
  Body,
};
