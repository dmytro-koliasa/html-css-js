import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Таймеры:</strong> setTimeout, setInterval, requestAnimationFrame.
        </Text>
        <Text>
          <strong>События:</strong> клики, ввод, прокрутка, загрузка страницы и ресурсов.
        </Text>
        <Text>
          <strong>Сеть:</strong> fetch, XMLHttpRequest, WebSocket, Server-Sent Events.
        </Text>
        <Text>
          <strong>Хранилище и файлы:</strong> IndexedDB, чтение файлов, Cache API.
        </Text>
        <Text>
          <strong>Устройства и воркеры:</strong> геолокация, камера, Web Workers, сообщения между
          окнами.
        </Text>
        <Text>
          <strong>Языковые:</strong> промисы, async/await, наблюдатели (MutationObserver,
          IntersectionObserver).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: браузер
setTimeout(() => console.log("таймер"), 1000);
button.addEventListener("click", () => console.log("клик"));
fetch("/api").then((r) => r.json());`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedAsyncEvents: ArticleData = {
  id: "async-events",
  title: "Где встречается асинхронность",
  links: [
    readAbout(
      "асинхронный JavaScript",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS",
    ),
  ],
  Body,
};
