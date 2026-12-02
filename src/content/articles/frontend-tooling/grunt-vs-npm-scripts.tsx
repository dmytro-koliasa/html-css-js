import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Grunt</strong> это отдельная система с <strong>плагинами и конфигом</strong>:
          нужен пакет-обёртка для каждого инструмента (grunt-sass, grunt-contrib-uglify).
        </Text>
        <Text>
          <strong>npm scripts</strong> запускают <strong>сами инструменты</strong> (sass, eslint,
          terser) <strong>напрямую</strong> одной строкой в package.json. Нет прослойки, меньше
          зависимостей и обновлять проще.
        </Text>
        <Text>
          <strong>Минусы npm scripts:</strong> сложные сценарии превращаются в длинные строки,
          различия между Windows и Unix, нет встроенных конвейеров.
        </Text>
        <Text>
          <strong>Практика:</strong> простых сборок хватает npm scripts, а Grunt сегодня встречается
          в <strong>старых</strong> проектах.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{
   "scripts": {
      "css": "sass src/style.scss dist/style.css",
      "lint": "eslint src",
      "build": "npm run lint && npm run css"
   }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingGruntVsNpmScripts: ArticleData = {
  id: "grunt-vs-npm-scripts",
  title: "Grunt и npm scripts",
  links: [readAbout("npm scripts", "https://docs.npmjs.com/cli/using-npm/scripts")],
  Body,
};
