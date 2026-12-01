import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Все перечисляемые, включая унаследованные:</strong> цикл <strong>for...in</strong>
          .
        </Text>
        <Text>
          <strong>Только собственные перечисляемые (строковые):</strong>{" "}
          <strong>Object.keys()</strong>. Такие же есть для значений (<strong>Object.values</strong>
          ) и пар (<strong>Object.entries</strong>).
        </Text>
        <Text>
          <strong>Все собственные строковые, и неперечисляемые:</strong>{" "}
          Object.getOwnPropertyNames(). <strong>Все собственные, включая символы:</strong>{" "}
          Reflect.ownKeys().
        </Text>
        <Text>
          <strong>Проверка собственного свойства:</strong> <strong>Object.hasOwn(obj, key)</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const parent = { inherited: 1 };
const child = Object.create(parent);
child.own = 2;

const keys = [];
for (const k in child) keys.push(k);

console.log(keys);                                // [ 'own', 'inherited' ]
console.log(Object.keys(child));                  // [ 'own' ]
console.log(Object.hasOwn(child, "own"));         // true
console.log(Object.hasOwn(child, "inherited"));   // false`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsObjectKeys: ArticleData = {
  id: "object-keys",
  title: "Ключи объекта",
  links: [
    readAbout(
      "Object.keys",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys",
    ),
  ],
  Body,
};
