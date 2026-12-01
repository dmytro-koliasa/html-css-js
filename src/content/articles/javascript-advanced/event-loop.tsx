import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          JavaScript выполняется <strong>в одном потоке</strong>: есть <strong>стек вызовов</strong>
          . Асинхронные операции берёт на себя окружение (таймеры, сеть), а готовые колбэки ждут в
          очередях.
        </Text>
        <Text>
          <strong>Event loop</strong> это цикл, который, когда стек опустеет,{" "}
          <strong>берёт следующую задачу из очереди</strong> и выполняет её.
        </Text>
        <Text>
          <strong>Очередь задач (macrotask):</strong> таймеры, события, ввод-вывод.{" "}
          <strong>Очередь микрозадач:</strong> промисы, queueMicrotask, MutationObserver.
        </Text>
        <Text>
          <strong>Порядок:</strong> весь синхронный код, затем <strong>все микрозадачи</strong>,
          затем следующая задача. Отрисовка страницы происходит между задачами.
        </Text>
        <Text>
          <strong>Следствие:</strong> долгий синхронный код <strong>блокирует</strong> страницу.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const out = [];

out.push("1 sync");
setTimeout(() => out.push("4 timeout"), 0);
Promise.resolve().then(() => out.push("3 microtask"));
out.push("2 sync");

setTimeout(() => console.log(out), 5);   // [ '1 sync', '2 sync', '3 microtask', '4 timeout' ]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedEventLoop: ArticleData = {
  id: "event-loop",
  title: "Event Loop",
  links: [
    readAbout("цикл событий", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop"),
  ],
  Body,
};
