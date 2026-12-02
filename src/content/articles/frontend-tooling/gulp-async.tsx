import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Потоков (threads) нет:</strong> Gulp работает в Node.js, то есть{" "}
          <strong>в одном потоке</strong>. Асинхронность нужна для того, чтобы{" "}
          <strong>не ждать диск и сеть</strong> и выполнять задачи вперемешку, а не параллельно по
          ядрам.
        </Text>
        <Text>
          <strong>Завершение задачи</strong> Gulp узнаёт по результату:{" "}
          <strong>возвращённый поток</strong>, <strong>промис или async-функция</strong>,{" "}
          <strong>колбэк done</strong>, дочерний процесс. Забыли вернуть значение, получите ошибку
          «Did you forget to signal async completion?».
        </Text>
        <Text>
          <strong>Синхронизация:</strong> <strong>series</strong> запускает задачи{" "}
          <strong>строго по очереди</strong> (следующая стартует после завершения предыдущей),{" "}
          <strong>parallel</strong> одновременно. <strong>Зависимости</strong> выражают композицией,
          а не списками имён.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`import gulp from "gulp";

const { series, parallel } = gulp;

function a(done) { setTimeout(done, 100); }      // колбэк
async function b() { /* промис */ }
function c() { return gulp.src("src/*").pipe(gulp.dest("dist")); }   // поток

export default series(a, parallel(b, c));`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingGulpAsync: ArticleData = {
  id: "gulp-async",
  title: "Асинхронность и порядок задач в Gulp",
  links: [
    readAbout(
      "асинхронное завершение",
      "https://gulpjs.com/docs/en/getting-started/async-completion",
    ),
  ],
  Body,
};
