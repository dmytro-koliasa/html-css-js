import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Да, различия есть.</strong> Скрипты выполняются оболочкой системы:{" "}
          <strong>sh</strong> на Mac и Linux, <strong>cmd.exe</strong> на Windows (по умолчанию).
        </Text>
        <Text>
          <strong>Что ломается:</strong> <strong>переменные окружения</strong> (NODE_ENV=production
          node app.js не работает в cmd), <strong>rm, cp, mkdir -p</strong>, пути со слэшами,
          одинарные кавычки, символы-подстановки (glob) и некоторые операторы.
        </Text>
        <Text>
          <strong>Что одинаково:</strong> <strong>&amp;&amp;</strong> (последовательно).
        </Text>
        <Text>
          <strong>Как писать универсально:</strong> <strong>cross-env</strong> для переменных,{" "}
          <strong>rimraf</strong> или <strong>del-cli</strong> вместо rm, <strong>cpy-cli</strong>{" "}
          вместо cp, <strong>двойные кавычки</strong> (JSON требует экранирования), логику выносить
          в <strong>Node-скрипты</strong>. Можно указать оболочку: <strong>script-shell</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{
   "scripts": {
      "build": "cross-env NODE_ENV=production webpack",
      "clean": "rimraf dist",
      "lint": "eslint \\"src/**/*.js\\""
   }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingNpmScriptsOs: ArticleData = {
  id: "npm-scripts-os",
  title: "npm scripts в Windows и POSIX",
  links: [
    readAbout("скрипты npm", "https://docs.npmjs.com/cli/using-npm/scripts#environment"),
    readAbout("cross-env", "https://github.com/kentcdodds/cross-env"),
  ],
  Body,
};
