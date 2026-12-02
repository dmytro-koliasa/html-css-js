import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>gulp-sass</strong> это плагин-обёртка, а компилятором служит пакет{" "}
          <strong>sass</strong> (Dart Sass). Нужно <strong>передать реализацию</strong> при
          подключении.
        </Text>
        <Text>
          <strong>Схема:</strong> <strong>src</strong> читает файлы, <strong>pipe(sass())</strong>{" "}
          компилирует, <strong>dest</strong> записывает результат. Для наблюдения за файлами есть{" "}
          <strong>watch</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`import gulp from "gulp";
import gulpSass from "gulp-sass";
import * as dartSass from "sass";

const sass = gulpSass(dartSass);

export function styles() {
   return gulp
      .src("src/**/*.scss")
      .pipe(sass({ style: "compressed" }).on("error", sass.logError))
      .pipe(gulp.dest("dist"));
}

export function watch() {
   gulp.watch("src/**/*.scss", styles);
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingGulpScss: ArticleData = {
  id: "gulp-scss",
  title: "Компиляция SCSS в Gulp",
  links: [readAbout("gulp-sass", "https://github.com/dlmanning/gulp-sass")],
  Body,
};
