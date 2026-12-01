import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Массив:</strong> элементы по порядку, быстрый доступ по индексу.{" "}
          <strong>Связный список:</strong> узлы со ссылками, быстрая вставка и удаление.
        </Text>
        <Text>
          <strong>Стек</strong> (LIFO) и <strong>очередь</strong> (FIFO).{" "}
          <strong>Хеш-таблица:</strong> быстрый поиск по ключу (Map, Object, Set).
        </Text>
        <Text>
          <strong>Дерево:</strong> иерархия (DOM, файловая система),{" "}
          <strong>двоичное дерево поиска</strong>, <strong>куча</strong> (приоритетная очередь).{" "}
          <strong>Граф:</strong> связи между объектами. <strong>Trie:</strong> дерево строк для
          подсказок.
        </Text>
        <Text>
          <strong>Выбор:</strong> зависит от того, какие операции выполняются чаще всего.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`class Node {
   constructor(value, next = null) {
      this.value = value;
      this.next = next;
   }
}

const list = new Node(1, new Node(2, new Node(3)));
console.log(list.next.next.value);           // 3`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedDataStructuresOverview: ArticleData = {
  id: "data-structures-overview",
  title: "Структуры данных",
  links: [
    readAbout(
      "структуры данных",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures",
    ),
  ],
  Body,
};
