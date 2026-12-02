import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Worker (Web Worker)</strong> это <strong>отдельный поток</strong> для тяжёлых
          вычислений, чтобы не блокировать страницу. Принадлежит <strong>одной странице</strong>,
          доступа к DOM нет.
        </Text>
        <Text>
          <strong>SharedWorker</strong> общий для{" "}
          <strong>нескольких вкладок, окон и фреймов</strong> одного источника. Общение через{" "}
          <strong>порты</strong>.
        </Text>
        <Text>
          <strong>Service Worker</strong> это <strong>прокси между страницей и сетью</strong>:
          перехватывает запросы, кеширует, даёт <strong>офлайн-режим</strong>, push-уведомления и
          фоновую синхронизацию. Работает даже когда страница закрыта, нужен <strong>HTTPS</strong>.
        </Text>
        <Text>
          <strong>Общее:</strong> у воркеров нет window и document, обмен с главным потоком через{" "}
          <strong>сообщения</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const code = "onmessage = (e) => postMessage(e.data * 2);";
const worker = new Worker(URL.createObjectURL(new Blob([code])));

worker.onmessage = (event) => console.log(event.data);   // 42
worker.postMessage(21);`}</CodeBlock>
        <CodeBlock>{`// skip: регистрация service worker
navigator.serviceWorker.register("/sw.js");`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiWorkers: ArticleData = {
  id: "workers",
  title: "Worker, SharedWorker и Service Worker",
  links: [
    readAbout("Web Workers", "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API"),
    readAbout(
      "Service Worker",
      "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API",
    ),
  ],
  Body,
};
