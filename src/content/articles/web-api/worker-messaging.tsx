import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Воркер вызывает <strong>postMessage(данные)</strong>, а в главном потоке данные приходят в{" "}
          <strong>worker.onmessage</strong> (событие message, поле <strong>event.data</strong>).
          Обратно так же: worker.postMessage.
        </Text>
        <Text>
          <strong>Данные копируются</strong> алгоритмом структурного клонирования (объекты, массивы,
          Map, Set, даты; функции нельзя).
        </Text>
        <Text>
          <strong>Без копирования:</strong> <strong>transferable-объекты</strong> (например,
          ArrayBuffer) передают во втором аргументе, они <strong>переходят</strong> от одного потока
          к другому.
        </Text>
        <Text>
          <strong>Ошибки:</strong> событие <strong>error</strong>. <strong>Другие способы:</strong>{" "}
          MessageChannel и BroadcastChannel.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const code = \`
   onmessage = (event) => {
      const sum = event.data.reduce((a, b) => a + b, 0);
      postMessage({ sum });
   };
\`;

// transferable: буфер переходит воркеру и у отправителя пустеет
const buffer = new ArrayBuffer(8);
const other = new Worker(URL.createObjectURL(new Blob(["onmessage = () => {};"])));
other.postMessage(buffer, [buffer]);
console.log(buffer.byteLength);                                // 0

// обычное сообщение: данные копируются, ответ приходит позже
const worker = new Worker(URL.createObjectURL(new Blob([code])));
worker.onmessage = (event) => console.log(event.data.sum);   // 10
worker.postMessage([1, 2, 3, 4]);`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiWorkerMessaging: ArticleData = {
  id: "worker-messaging",
  title: "Передача данных из воркера в главный поток",
  links: [
    readAbout("postMessage", "https://developer.mozilla.org/en-US/docs/Web/API/Worker/postMessage"),
  ],
  Body,
};
