import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Symbol</strong> создаёт <strong>уникальный идентификатор</strong>: два символа не
          равны, даже с одинаковым описанием.
        </Text>
        <Text>
          <strong>Зачем:</strong> <strong>скрытые ключи объекта</strong>, которые не конфликтуют с
          обычными. Символьные свойства не попадают в Object.keys() и for...in.
        </Text>
        <Text>
          <strong>Глобальный реестр:</strong> Symbol.for("ключ") возвращает один и тот же символ для
          одного ключа.
        </Text>
        <Text>
          <strong>Встроенные символы</strong> (Symbol.iterator, Symbol.toPrimitive) настраивают
          поведение объектов.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const id = Symbol("id");
const user = { name: "Аня", [id]: 123 };

console.log(user[id]);                              // 123
console.log(Object.keys(user));                     // [ 'name' ]
console.log(Symbol("a") === Symbol("a"));           // false
console.log(Symbol.for("a") === Symbol.for("a"));   // true
console.log(id.description);                        // id`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsSymbol: ArticleData = {
  id: "symbol",
  title: "Symbol",
  links: [
    readAbout(
      "Symbol",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
    ),
  ],
  Body,
};
