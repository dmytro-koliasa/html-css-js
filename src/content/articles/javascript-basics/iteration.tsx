import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>for</strong> классический цикл со счётчиком. <strong>for...of</strong> обходит{" "}
          <strong>значения</strong> итерируемых объектов (массивы, строки, Map, Set).{" "}
          <strong>for...in</strong> обходит <strong>ключи</strong> объекта.
        </Text>
        <Text>
          <strong>Методы массива:</strong> forEach, map, filter, reduce, some, every, find.
        </Text>
        <Text>
          <strong>Для объекта:</strong> Object.keys, Object.values, Object.entries с for...of или
          методами массива.
        </Text>
        <Text>
          <strong>for...of подходит</strong> для await и позволяет использовать break и continue.{" "}
          <strong>Для массивов не используйте for...in.</strong>
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const out = [];

for (const v of ["a", "b"]) out.push(v);
for (const i in ["a", "b"]) out.push(i);
for (const [k, v] of Object.entries({ x: 1 })) out.push(k + v);

console.log(out);                // [ 'a', 'b', '0', '1', 'x1' ]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsIteration: ArticleData = {
  id: "iteration",
  title: "Обход объектов и массивов",
  links: [
    readAbout(
      "циклы и итерация",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration",
    ),
  ],
  Body,
};
