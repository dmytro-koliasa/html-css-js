import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>JSLint</strong> (Дуглас Крокфорд): самый старый,{" "}
          <strong>жёсткий и почти ненастраиваемый</strong>. <strong>JSHint:</strong> ответвление
          JSLint с <strong>настройками</strong>, проще и мягче, но расширять сложно.
        </Text>
        <Text>
          <strong>JSCS:</strong> проверял только <strong>стиль кода</strong> (отступы, кавычки),
          параллельно с JSHint. Проект <strong>объединён с ESLint</strong> и больше не развивается.
        </Text>
        <Text>
          <strong>ESLint:</strong> <strong>подключаемые правила и плагины</strong>, разбор через
          AST, поддержка нового синтаксиса, <strong>JSX и TypeScript</strong>, исправление кода
          (--fix), общие конфиги. Сегодня <strong>стандарт де-факто</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// eslint.config.js
export default [
   {
      rules: {
         semi: "error",
         quotes: ["error", "double"],
         "no-unused-vars": "warn",
      },
   },
];`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingJsLinters: ArticleData = {
  id: "js-linters",
  title: "JSLint, JSHint, JSCS и ESLint",
  links: [readAbout("ESLint", "https://eslint.org/"), readAbout("JSHint", "https://jshint.com/")],
  Body,
};
