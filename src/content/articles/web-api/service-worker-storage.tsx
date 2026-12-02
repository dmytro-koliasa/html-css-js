import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>В Service Worker недоступны</strong> синхронные API:{" "}
          <strong>localStorage и sessionStorage</strong> (а также синхронный XHR).
        </Text>
        <Text>
          <strong>Используют:</strong> <strong>Cache API</strong> (хранить запросы и ответы,
          офлайн-режим) и <strong>IndexedDB</strong> (структурированные данные). Cookie доступны
          через асинхронный Cookie Store API, где он поддерживается.
        </Text>
        <Text>
          <strong>Почему так:</strong> воркер не должен блокировать поток синхронными вызовами.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// в воркере Web Storage недоступно
const worker = new Worker(URL.createObjectURL(new Blob(["postMessage(typeof localStorage)"])));
worker.onmessage = (event) => console.log(event.data);   // undefined`}</CodeBlock>
        <CodeBlock>{`// skip: внутри service worker
self.addEventListener("install", (event) => {
   event.waitUntil(caches.open("v1").then((cache) => cache.addAll(["/", "/app.js"])));
});`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiServiceWorkerStorage: ArticleData = {
  id: "service-worker-storage",
  title: "Хранилища для Service Worker",
  links: [
    readAbout(
      "Service Worker",
      "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API",
    ),
    readAbout("Cache", "https://developer.mozilla.org/en-US/docs/Web/API/Cache"),
  ],
  Body,
};
