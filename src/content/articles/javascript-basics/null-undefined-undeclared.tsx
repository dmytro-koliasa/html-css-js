import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>undefined:</strong> переменная{" "}
          <strong>объявлена, но значение не присвоено</strong> (а также отсутствующее свойство и
          результат функции без return).
        </Text>
        <Text>
          <strong>null:</strong> значение <strong>«ничего»</strong>, которое присвоили намеренно.
        </Text>
        <Text>
          <strong>Необъявленная переменная:</strong> такого имени в коде <strong>нет вообще</strong>
          . Чтение вызывает <strong>ReferenceError</strong>.
        </Text>
        <Text>
          <strong>Как проверять:</strong> на undefined и null строгим сравнением; на оба сразу через{" "}
          <strong>== null</strong>; необъявленную без ошибки через <strong>typeof</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`let a;
const b = null;

console.log(a);                    // undefined
console.log(b);                    // null
console.log(typeof notDeclared);   // undefined

try {
   console.log(notDeclared);
} catch (e) {
   console.log(e.name);            // ReferenceError
}

console.log(a === undefined);      // true
console.log(b === null);           // true
console.log(a == null);            // true
console.log(b == null);            // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsNullUndefinedUndeclared: ArticleData = {
  id: "null-undefined-undeclared",
  title: "null, undefined и необъявленная переменная",
  links: [
    readAbout(
      "undefined",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined",
    ),
    readAbout(
      "null",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null",
    ),
  ],
  Body,
};
