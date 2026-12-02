import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Task runner</strong> это инструмент, который{" "}
          <strong>автоматически выполняет повторяющиеся задачи</strong> по описанию в конфиге:
          компиляция Sass, минификация, оптимизация картинок, линтинг, копирование файлов, запуск
          локального сервера с перезагрузкой, наблюдение за изменениями.
        </Text>
        <Text>
          <strong>Место в разработке:</strong> он связывает отдельные инструменты в{" "}
          <strong>процесс сборки</strong>: из исходников (src) получаются готовые файлы (dist).
        </Text>
        <Text>
          <strong>Примеры:</strong> <strong>Grunt</strong>, <strong>Gulp</strong>, а также{" "}
          <strong>npm scripts</strong>. Сегодня многие задачи берут на себя{" "}
          <strong>сборщики</strong> (webpack, Vite) и их плагины.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`src/*.scss  ->  Sass  ->  Autoprefixer  ->  минификация  ->  dist/style.min.css
src/*.js    ->  ESLint  ->  Babel  ->  сборка  ->  минификация  ->  dist/app.min.js`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingTaskRunner: ArticleData = {
  id: "task-runner",
  title: "Task runner и сборка",
  links: [
    readAbout(
      "инструменты фронтенда",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_tools/Overview",
    ),
  ],
  Body,
};
