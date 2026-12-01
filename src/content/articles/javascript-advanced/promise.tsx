import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Promise</strong> это объект, представляющий{" "}
          <strong>результат асинхронной операции</strong>, который будет известен позже.
        </Text>
        <Text>
          <strong>Состояния:</strong> <strong>pending</strong> (ожидание),{" "}
          <strong>fulfilled</strong> (успех), <strong>rejected</strong> (ошибка). Меняется один раз,
          дальше не меняется.
        </Text>
        <Text>
          <strong>Методы:</strong> <strong>then</strong> (успех), <strong>catch</strong> (ошибка),{" "}
          <strong>finally</strong> (в любом случае). Они возвращают новый промис, поэтому их можно
          соединять в цепочку.
        </Text>
        <Text>
          <strong>Комбинаторы:</strong> <strong>Promise.all</strong> (все или первая ошибка),{" "}
          <strong>allSettled</strong> (все результаты), <strong>race</strong> (первый
          завершившийся), <strong>any</strong> (первый успешный).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const wait = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

Promise.all([wait(1, 1), wait(2, 2)]).then((r) => console.log(r));   // [ 1, 2 ]

wait(10, "a")
   .then((v) => v + "b")
   .then((v) => console.log(v));                                      // ab`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedPromise: ArticleData = {
  id: "promise",
  title: "Промис",
  links: [
    readAbout(
      "промисы",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
    ),
    readAbout(
      "Promise",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    ),
  ],
  Body,
};
