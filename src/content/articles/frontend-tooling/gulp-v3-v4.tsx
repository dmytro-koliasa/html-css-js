import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Gulp 3:</strong> задачи через{" "}
          <strong>gulp.task("имя", ["зависимости"], функция)</strong>. Порядок выполнения
          зависимостей явно не гарантировался, поэтому ставили плагин <strong>run-sequence</strong>.
          Не работает на новых версиях Node.js.
        </Text>
        <Text>
          <strong>Gulp 4:</strong> вместо списка зависимостей <strong>gulp.series</strong> и{" "}
          <strong>gulp.parallel</strong>, строгий порядок,{" "}
          <strong>обязательно сообщать о завершении задачи</strong>, рекомендуются{" "}
          <strong>экспортируемые функции</strong> вместо gulp.task. Новый{" "}
          <strong>Undertaker</strong> и <strong>vinyl-fs</strong>.
        </Text>
        <Text>
          <strong>Gulp 5</strong> добавил, например, поддержку ESM (файл gulpfile.mjs) и убрал
          поддержку Node.js старше 10.13.
        </Text>
        <Text>
          <strong>Миграция:</strong> список зависимостей заменить композицией series и parallel.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// Gulp 3
gulp.task("build", ["clean", "styles"], function () {});

// Gulp 4
exports.build = gulp.series("clean", "styles");`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingGulpV3V4: ArticleData = {
  id: "gulp-v3-v4",
  title: "Gulp 3 и Gulp 4",
  links: [readAbout("Gulp 4", "https://gulpjs.com/docs/en/getting-started/quick-start")],
  Body,
};
