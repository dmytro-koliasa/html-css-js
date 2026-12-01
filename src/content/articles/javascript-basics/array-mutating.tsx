import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Изменяют исходный массив:</strong> push, pop, shift, unshift, splice, sort,
          reverse, fill, copyWithin.
        </Text>
        <Text>
          <strong>Не изменяют (возвращают новое):</strong> slice, concat, map, filter, reduce, flat,
          join, indexOf, includes, at.
        </Text>
        <Text>
          <strong>Новые неизменяющие версии:</strong> <strong>toSorted()</strong>,{" "}
          <strong>toReversed()</strong>, <strong>toSpliced()</strong>, <strong>with()</strong>.
        </Text>
        <Text>
          <strong>Почему важно:</strong> изменение массива влияет на все места, где он используется,
          особенно в состоянии интерфейса.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const a = [3, 1, 2];
const sorted = a.toSorted();
console.log(sorted, a);              // [ 1, 2, 3 ] [ 3, 1, 2 ]

a.sort();
console.log(a);                      // [ 1, 2, 3 ]

console.log([1, 2, 3].slice(1));     // [ 2, 3 ]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsArrayMutating: ArticleData = {
  id: "array-mutating",
  title: "Методы массива: изменяют и не изменяют",
  links: [
    readAbout(
      "методы массива",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array",
    ),
  ],
  Body,
};
