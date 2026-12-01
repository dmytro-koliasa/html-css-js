import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Strict mode</strong> включается строкой <strong>"use strict"</strong> в начале
          файла или функции. В ES-модулях и классах он <strong>включён автоматически</strong>.
        </Text>
        <Text>
          <strong>Плюсы:</strong> ошибки вместо молчаливых сбоев (присваивание необъявленной
          переменной, запись в неизменяемое свойство),{" "}
          <strong>this в обычной функции равен undefined</strong>, запрещены дублирующиеся параметры
          и устаревшие конструкции (with, восьмеричные литералы).
        </Text>
        <Text>
          <strong>Минусы:</strong> старый код может перестать работать; склейка файлов с разным
          режимом может дать неожиданное поведение.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`function sloppy() {
   x = 1;                         // создаёт глобальную переменную
   return typeof x;
}
console.log(sloppy());            // number

function strict() {
   "use strict";
   try {
      y = 1;
   } catch (e) {
      return e.name;
   }
}
console.log(strict());            // ReferenceError`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsStrictMode: ArticleData = {
  id: "strict-mode",
  title: "Строгий режим",
  links: [
    readAbout(
      "строгий режим",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode",
    ),
  ],
  Body,
};
