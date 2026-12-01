import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Исполнитель</strong> промиса (функция в new Promise) выполняется{" "}
          <strong>синхронно</strong>, сразу при создании.
        </Text>
        <Text>
          <strong>Колбэки then выполняются всегда асинхронно</strong>, даже если промис уже
          завершён: как микрозадачи, после синхронного кода.
        </Text>
        <Text>
          <strong>Обернуть готовое значение:</strong> <strong>Promise.resolve(значение)</strong>.{" "}
          <strong>async-функция</strong> автоматически оборачивает результат в промис.
        </Text>
        <Text>
          <strong>Поэтому</strong> порядок: синхронный код, затем then.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`console.log("start");                              // start

const p = new Promise((resolve) => {
   console.log("executor");                        // executor
   resolve("done");
});

console.log("end");                                // end
p.then((v) => console.log(v));                     // done`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedSyncAsyncPromise: ArticleData = {
  id: "sync-async-promise",
  title: "Синхронный код в промисе",
  links: [
    readAbout(
      "создание промиса",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/Promise",
    ),
  ],
  Body,
};
