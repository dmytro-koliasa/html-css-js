import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Задача</strong> это <strong>функция</strong>, которая возвращает поток, промис или
          принимает колбэк. Функции, экспортированные из gulpfile, становятся командами.
        </Text>
        <Text>
          <strong>Что можно:</strong> компиляция, минификация, склейка, оптимизация картинок,
          копирование, очистка, сервер с автоперезагрузкой, наблюдение.
        </Text>
        <Text>
          <strong>Сложный конвейер:</strong> цепочка <strong>pipe</strong>, а задачи составляют
          через <strong>series</strong> (по очереди) и <strong>parallel</strong> (одновременно).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`import gulp from "gulp";

const { src, dest, series, parallel } = gulp;

const clean = async () => { /* удалить dist */ };
const styles = () => src("src/*.css").pipe(dest("dist"));
const scripts = () => src("src/*.js").pipe(dest("dist"));

export const build = series(clean, parallel(styles, scripts));
export default build;`}</CodeBlock>
        <CodeBlock lang="bash">{`npx gulp build`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingGulpTasks: ArticleData = {
  id: "gulp-tasks",
  title: "Задачи и конвейеры Gulp",
  links: [
    readAbout("создание задач", "https://gulpjs.com/docs/en/getting-started/creating-tasks"),
    readAbout(
      "series и parallel",
      "https://gulpjs.com/docs/en/getting-started/creating-tasks#compose-tasks",
    ),
  ],
  Body,
};
