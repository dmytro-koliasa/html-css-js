import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Стек (stack)</strong> работает по принципу <strong>LIFO</strong>: последним
          пришёл, первым вышел. Операции push и pop. <strong>Плюсы:</strong> очень просто и быстро.{" "}
          <strong>Минусы:</strong> доступен только верхний элемент.
        </Text>
        <Text>
          <strong>Очередь (queue)</strong> работает по принципу <strong>FIFO</strong>: первым
          пришёл, первым вышел. <strong>Плюсы:</strong> порядок обработки. <strong>Минусы:</strong>{" "}
          на массиве shift может быть медленным при больших размерах.
        </Text>
        <Text>
          <strong>Хеш-таблица</strong> хранит пары «ключ-значение», позиция вычисляется{" "}
          <strong>хеш-функцией</strong>. <strong>Плюсы:</strong> поиск, вставка и удаление в среднем
          за O(1). <strong>Минусы:</strong> нет порядка по значению, коллизии и расход памяти.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const stack = [];
stack.push(1);
stack.push(2);
console.log(stack.pop());                    // 2

const queue = [];
queue.push(1);
queue.push(2);
console.log(queue.shift());                  // 1

const table = new Map([["apple", 3]]);
table.set("pear", 5);
console.log(table.get("pear"));              // 5`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedStackQueueHash: ArticleData = {
  id: "stack-queue-hash",
  title: "Стек, очередь и хеш-таблица",
  links: [
    readAbout(
      "Map",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map",
    ),
  ],
  Body,
};
