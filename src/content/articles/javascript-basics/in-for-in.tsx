import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>in</strong> проверяет, есть ли свойство{" "}
          <strong>в объекте или в его прототипах</strong>.
        </Text>
        <Text>
          <strong>for...in</strong> перебирает <strong>перечисляемые</strong> строковые ключи,{" "}
          <strong>включая унаследованные</strong>.
        </Text>
        <Text>
          <strong>Проблемы for...in:</strong> захватывает унаследованное (нужна проверка hasOwn);
          для массивов даёт индексы строками и может зацепить лишние свойства.
        </Text>
        <Text>
          <strong>Порядок:</strong> сначала целочисленные ключи по возрастанию, затем строки в
          порядке добавления. Стандарт закрепил это сравнительно недавно, а{" "}
          <strong>старые браузеры</strong> обходили ключи по-разному, например числовые в порядке
          добавления.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const o = { b: 1, 2: 1, a: 1, 1: 1 };

console.log(Object.keys(o));                // [ '1', '2', 'b', 'a' ]
console.log("a" in o);                      // true
console.log("toString" in o);               // true
console.log(Object.hasOwn(o, "toString"));  // false`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsInForIn: ArticleData = {
  id: "in-for-in",
  title: "Оператор in и цикл for...in",
  links: [
    readAbout(
      "in",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in",
    ),
    readAbout(
      "for...in",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in",
    ),
  ],
  Body,
};
