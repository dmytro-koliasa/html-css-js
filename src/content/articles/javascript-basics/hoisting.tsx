import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Hoisting</strong> это то, что объявления{" "}
          <strong>обрабатываются до выполнения кода</strong>, поэтому имя известно с начала своей
          области.
        </Text>
        <Text>
          <strong>var:</strong> всплывает, пока значение <strong>undefined</strong>.{" "}
          <strong>function-объявления:</strong> всплывают <strong>целиком</strong>, их можно вызвать
          до объявления.
        </Text>
        <Text>
          <strong>let, const, class:</strong> тоже учитываются, но находятся в{" "}
          <strong>временной мёртвой зоне (TDZ)</strong> до строки объявления: обращение даёт
          ReferenceError.
        </Text>
        <Text>
          <strong>Функциональные выражения</strong> (var f = function) ведут себя как var: имя есть,
          но значение undefined, вызов даёт TypeError.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`console.log(x);                  // undefined
var x = 5;

try {
   console.log(y);
} catch (e) {
   console.log(e.name);          // ReferenceError
}
let y = 1;

console.log(sum(2, 3));          // 5
function sum(a, b) { return a + b; }

try {
   mul(2, 3);
} catch (e) {
   console.log(e.name);          // TypeError
}
var mul = function (a, b) { return a * b; };`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsHoisting: ArticleData = {
  id: "hoisting",
  title: "Всплытие переменных",
  links: [readAbout("hoisting", "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting")],
  Body,
};
