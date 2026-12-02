import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Grunt</strong> это <strong>task runner, управляемый конфигурацией</strong>: в
          файле <strong>Gruntfile.js</strong> описывают <strong>настройки плагинов</strong> и
          порядок задач, а не пишут код обработки.
        </Text>
        <Text>
          <strong>Что можно:</strong> компиляция Sass и Less, минификация (uglify, cssmin), склейка
          файлов, линтинг, копирование и очистка, оптимизация картинок, запуск тестов, наблюдение за
          файлами (watch).
        </Text>
        <Text>
          <strong>Создать задачу:</strong>{" "}
          <strong>grunt.registerTask("имя", ["задача1", "задача2"])</strong> или функция.{" "}
          <strong>Компиляция SCSS:</strong> плагин <strong>grunt-sass</strong> с компилятором Sass.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`module.exports = function (grunt) {
   grunt.initConfig({
      sass: {
         options: { implementation: require("sass") },
         dist: {
            files: { "dist/style.css": "src/style.scss" },
         },
      },
      watch: {
         styles: { files: ["src/**/*.scss"], tasks: ["sass"] },
      },
   });

   grunt.loadNpmTasks("grunt-sass");
   grunt.loadNpmTasks("grunt-contrib-watch");

   grunt.registerTask("hello", () => grunt.log.writeln("Привет"));
   grunt.registerTask("default", ["sass"]);
};`}</CodeBlock>
        <CodeBlock lang="bash">{`npx grunt          # выполнить default
npx grunt sass     # выполнить одну задачу`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingGruntBasics: ArticleData = {
  id: "grunt-basics",
  title: "Grunt: задачи и компиляция SCSS",
  links: [
    readAbout("Grunt", "https://gruntjs.com/getting-started"),
    readAbout("grunt-sass", "https://github.com/sindresorhus/grunt-sass"),
  ],
  Body,
};
