import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Error</strong> базовый тип. Встроенные: <strong>SyntaxError</strong> (неверный
          синтаксис, не удалось разобрать код или JSON), <strong>ReferenceError</strong> (обращение
          к необъявленной переменной), <strong>TypeError</strong> (неверный тип значения или
          операция), <strong>RangeError</strong> (число вне допустимого диапазона),{" "}
          <strong>URIError</strong>, <strong>EvalError</strong>, <strong>AggregateError</strong>.
        </Text>
        <Text>
          <strong>Вывод ошибки</strong> содержит <strong>name</strong>, <strong>message</strong> и{" "}
          <strong>stack</strong> (цепочку вызовов), по ним находят место и причину. Свойство{" "}
          <strong>cause</strong> хранит исходную ошибку.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const tries = [
   () => JSON.parse("{"),
   () => notDefined,
   () => null.x,
   () => new Array(-1),
   () => decodeURIComponent("%"),
];

const names = tries.map((f) => {
   try {
      f();
   } catch (e) {
      return e.name;
   }
});

console.log(names);   // [ 'SyntaxError', 'ReferenceError', 'TypeError', 'RangeError', 'URIError' ]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsErrorTypes: ArticleData = {
  id: "error-types",
  title: "Типы ошибок",
  links: [
    readAbout(
      "Error",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error",
    ),
  ],
  Body,
};
