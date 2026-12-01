import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Array:</strong> упорядоченный список. С push и pop работает как{" "}
          <strong>стек</strong>, с push и shift как <strong>очередь</strong>.
        </Text>
        <Text>
          <strong>Object:</strong> набор пар «ключ-значение».
        </Text>
        <Text>
          <strong>Map:</strong> пары, где ключом может быть <strong>любое значение</strong>; помнит
          порядок вставки. <strong>Set:</strong> набор <strong>уникальных</strong> значений.
        </Text>
        <Text>
          <strong>WeakMap</strong> и <strong>WeakSet:</strong> ключи только объекты, которые не
          мешают сборке мусора.
        </Text>
        <Text>
          <strong>Типизированные массивы</strong> (Uint8Array и другие) хранят числа в бинарном
          виде. Для данных в виде текста и обмена с сервером используют <strong>JSON</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const stack = [];
stack.push(1);
stack.push(2);
console.log(stack.pop());               // 2

const queue = [1, 2, 3];
console.log(queue.shift());             // 1

const set = new Set([1, 2, 2, 3]);
console.log(set.size);                  // 3

const map = new Map([["a", 1]]);
map.set({}, 2);
console.log(map.size);                  // 2`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsJsDataStructures: ArticleData = {
  id: "js-data-structures",
  title: "Структуры данных в JavaScript",
  links: [
    readAbout(
      "структуры данных",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures",
    ),
  ],
  Body,
};
