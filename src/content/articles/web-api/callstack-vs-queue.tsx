import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Стек вызовов (call stack)</strong> хранит{" "}
          <strong>выполняющиеся сейчас функции</strong>: вызов кладёт кадр сверху, возврат снимает.
          Принцип <strong>LIFO</strong>. Переполнение даёт <strong>RangeError</strong> (глубокая
          рекурсия).
        </Text>
        <Text>
          <strong>Очередь задач (task queue)</strong> хранит{" "}
          <strong>готовые к запуску колбэки</strong> (таймеры, события, ответы сети). Принцип{" "}
          <strong>FIFO</strong>.
        </Text>
        <Text>
          <strong>Связь:</strong> event loop берёт задачу из очереди{" "}
          <strong>только когда стек пуст</strong>. Поэтому долгая синхронная функция откладывает все
          колбэки.
        </Text>
        <Text>
          <strong>Микрозадачи</strong> (промисы) в отдельной очереди и выполняются раньше обычных
          задач.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`function recurse() {
   recurse();
}

try {
   recurse();
} catch (e) {
   console.log(e.name);                              // RangeError
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiCallstackVsQueue: ArticleData = {
  id: "callstack-vs-queue",
  title: "Стек вызовов и очередь задач",
  links: [
    readAbout("цикл событий", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop"),
  ],
  Body,
};
