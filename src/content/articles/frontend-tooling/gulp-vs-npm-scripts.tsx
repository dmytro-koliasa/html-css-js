import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Gulp:</strong> задачи как <strong>JavaScript-код</strong> и{" "}
          <strong>потоки</strong>, удобно для сложных конвейеров обработки файлов (много плагинов,
          шаги и условия).
        </Text>
        <Text>
          <strong>npm scripts:</strong> <strong>команды оболочки</strong> и инструменты напрямую,
          без прослойки, их проще читать и поддерживать для простых задач. Параллельный запуск
          делают через <strong>npm-run-all</strong> или <strong>concurrently</strong>.
        </Text>
        <Text>
          <strong>Выбор:</strong> простой процесс npm scripts, сложная обработка файлов Gulp.
          Сегодня оба заменяют <strong>сборщики</strong> (Vite, webpack) с их плагинами.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{
   "scripts": {
      "dev": "concurrently \\"npm:watch:css\\" \\"npm:serve\\"",
      "watch:css": "sass --watch src:dist",
      "serve": "http-server dist"
   }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingGulpVsNpmScripts: ArticleData = {
  id: "gulp-vs-npm-scripts",
  title: "Gulp и npm scripts",
  links: [readAbout("npm scripts", "https://docs.npmjs.com/cli/using-npm/scripts")],
  Body,
};
