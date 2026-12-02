import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>DOM недоступен:</strong> у воркера нет window и document. Общаться со страницей он
          может через <strong>postMessage</strong>, а страницу получать через{" "}
          <strong>clients</strong>.
        </Text>
        <Text>
          <strong>Как обновляется:</strong> браузер при переходе на страницу{" "}
          <strong>сверяет файл sw.js байт в байт</strong> с установленным. Если он изменился,
          устанавливается <strong>новая версия</strong>, но она <strong>ждёт</strong>, пока
          закроются все вкладки со старой.
        </Text>
        <Text>
          <strong>Ускорить:</strong> <strong>skipWaiting()</strong> в обработчике install и{" "}
          <strong>clients.claim()</strong> в activate. Обновление можно запросить вручную:{" "}
          <strong>registration.update()</strong>.
        </Text>
        <Text>
          <strong>Кеши:</strong> использовать <strong>версионные имена</strong> и удалять старые в
          событии activate.
        </Text>
        <Text>
          <strong>Совет:</strong> сам файл sw.js не кешировать надолго (Cache-Control: no-cache).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: код внутри sw.js
const CACHE = "app-v2";

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
   event.waitUntil(
      caches.keys().then((names) =>
         Promise.all(names.filter((name) => name !== CACHE).map((name) => caches.delete(name))),
      ),
   );
   self.clients.claim();
});`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiServiceWorkerUpdate: ArticleData = {
  id: "service-worker-update",
  title: "Обновление Service Worker и доступ к DOM",
  links: [
    readAbout(
      "жизненный цикл",
      "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers",
    ),
  ],
  Body,
};
