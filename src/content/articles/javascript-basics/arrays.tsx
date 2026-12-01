import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Массив</strong> это <strong>упорядоченный список</strong> значений, доступных по
          индексу с нуля. Это объект со свойством length.
        </Text>
        <Text>
          <strong>Создание:</strong> литерал <strong>[]</strong>, <strong>new Array(n)</strong>{" "}
          (пустые «дыры»), <strong>Array.of()</strong>, <strong>Array.from()</strong>.
        </Text>
        <Text>
          <strong>Какие данные:</strong> <strong>любые</strong>, в том числе вперемешку: числа,
          строки, объекты, другие массивы, функции.
        </Text>
        <Text>
          <strong>Порядок гарантирован:</strong> элементы идут в порядке индексов, а методы вроде
          push добавляют в конец.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const mixed = [1, "a", { x: 1 }, [2], null, () => 1];
console.log(mixed.length);                                // 6
console.log(new Array(3));                                // [ <3 empty items> ]
console.log(Array.of(3));                                 // [ 3 ]
console.log(Array.from({ length: 3 }, (_, i) => i * 2));  // [ 0, 2, 4 ]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsArrays: ArticleData = {
  id: "arrays",
  title: "Массивы",
  links: [
    readAbout(
      "Array",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array",
    ),
  ],
  Body,
};
