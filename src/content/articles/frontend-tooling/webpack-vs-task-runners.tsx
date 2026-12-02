import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Task runner (Grunt, Gulp)</strong> выполняет <strong>задачи над файлами</strong>:
          взять файлы по маске, обработать и положить в папку. О зависимостях между модулями он{" "}
          <strong>ничего не знает</strong>.
        </Text>
        <Text>
          <strong>webpack</strong> понимает <strong>модули и их связи</strong>: строит граф из
          import и require, удаляет неиспользуемое, разбивает на части и подставляет в нужном
          порядке.
        </Text>
        <Text>
          <strong>Задачи:</strong> task runner подходит для{" "}
          <strong>цепочек обработки файлов</strong> (картинки, копирование, генерация), webpack для{" "}
          <strong>сборки приложения</strong> из модулей.
        </Text>
        <Text>
          <strong>Вместе:</strong> раньше их часто сочетали (Gulp запускал webpack), сейчас сборщики
          с плагинами берут на себя почти всё.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`Gulp:     src/*.scss -> sass -> dest      (по маске файлов)
webpack:  index.js -> import ... -> граф модулей -> bundle.js + style.css`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingWebpackVsTaskRunners: ArticleData = {
  id: "webpack-vs-task-runners",
  title: "webpack и Grunt или Gulp",
  links: [readAbout("концепции webpack", "https://webpack.js.org/concepts/")],
  Body,
};
