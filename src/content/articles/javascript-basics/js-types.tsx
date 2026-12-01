import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Примитивы</strong> (7): <strong>string</strong>, <strong>number</strong>,{" "}
          <strong>bigint</strong>, <strong>boolean</strong>, <strong>undefined</strong>,{" "}
          <strong>null</strong>, <strong>symbol</strong>.
        </Text>
        <Text>
          <strong>Объекты:</strong> всё остальное, включая массивы, функции, даты и регулярные
          выражения.
        </Text>
        <Text>
          Тип значения определяет <strong>typeof</strong>. <strong>Исторические странности:</strong>{" "}
          typeof null даёт "object" (ошибка языка, которую оставили для совместимости), а для
          функции результат "function", хотя функция это объект.
        </Text>
        <Text>
          Тип есть у <strong>значения</strong>, а не у переменной: одна переменная может хранить
          разные типы.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`console.log(typeof 42);              // number
console.log(typeof 10n);             // bigint
console.log(typeof "text");          // string
console.log(typeof true);            // boolean
console.log(typeof undefined);       // undefined
console.log(typeof Symbol());        // symbol
console.log(typeof {});              // object
console.log(typeof [].length);       // number
console.log(typeof function () {});  // function
console.log(typeof null);            // object`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsJsTypes: ArticleData = {
  id: "js-types",
  title: "Типы данных",
  links: [
    readAbout(
      "типы данных",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures",
    ),
    readAbout(
      "typeof",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof",
    ),
  ],
  Body,
};
