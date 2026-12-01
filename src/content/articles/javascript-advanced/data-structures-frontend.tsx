import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Стек:</strong> <strong>стек вызовов</strong> JavaScript, история переходов
          браузера (назад и вперёд), отмена и повтор действий (два стека).
        </Text>
        <Text>
          <strong>Очередь:</strong> <strong>очередь задач и микрозадач</strong> цикла событий,
          очередь запросов и анимаций.
        </Text>
        <Text>
          <strong>Дерево:</strong> <strong>DOM</strong>, виртуальный DOM, дерево компонентов, дерево
          стилей.
        </Text>
        <Text>
          <strong>Хеш-таблица:</strong> Map и Set, кеширование, быстрый поиск по id (нормализация
          данных).
        </Text>
        <Text>
          <strong>Граф:</strong> зависимости модулей в сборщике, связи между данными.
        </Text>
        <Text>
          <strong>Trie:</strong> подсказки при вводе. <strong>Массивы и объекты:</strong> JSON и
          списки на экране.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// отмена и повтор на двух стеках
const undo = [];
const redo = [];

undo.push("a");
undo.push("b");
redo.push(undo.pop());          // отменили "b"
console.log(undo, redo);        // [ 'a' ] [ 'b' ]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedDataStructuresFrontend: ArticleData = {
  id: "data-structures-frontend",
  title: "Структуры данных во фронтенде",
  links: [
    readAbout("стек вызовов", "https://developer.mozilla.org/en-US/docs/Glossary/Call_stack"),
  ],
  Body,
};
