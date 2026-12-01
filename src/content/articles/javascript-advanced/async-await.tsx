import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>async/await</strong> это синтаксис над промисами.{" "}
          <strong>async-функция всегда возвращает промис</strong>, а <strong>await</strong>{" "}
          приостанавливает <strong>только эту функцию</strong> (не весь поток) до результата.
        </Text>
        <Text>
          <strong>Плюсы:</strong> код читается как синхронный, обычный <strong>try/catch</strong>,
          проще отладка и условия с циклами.
        </Text>
        <Text>
          <strong>Минусы:</strong> легко случайно сделать запросы <strong>последовательными</strong>{" "}
          вместо параллельных; нужен try/catch; await работает только внутри async-функции и модулей
          (top-level await).
        </Text>
        <Text>
          <strong>Промисы</strong> удобны для комбинаторов и параллельных задач.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const wait = (ms, v) => new Promise((resolve) => setTimeout(() => resolve(v), ms));

async function load() {
   const [a, b] = await Promise.all([wait(5, "a"), wait(5, "b")]);   // параллельно
   return a + b;
}

load().then((r) => console.log(r));        // ab`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedAsyncAwait: ArticleData = {
  id: "async-await",
  title: "async и await",
  links: [
    readAbout(
      "async function",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    ),
    readAbout(
      "await",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await",
    ),
  ],
  Body,
};
