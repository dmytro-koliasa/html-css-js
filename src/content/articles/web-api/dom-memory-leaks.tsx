import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Отсоединённые узлы:</strong> элемент удалён со страницы, но{" "}
          <strong>на него остаётся ссылка</strong> в переменной, массиве или кеше, и браузер не
          освобождает его вместе с поддеревом.
        </Text>
        <Text>
          <strong>Обработчики и замыкания:</strong> слушатель на{" "}
          <strong>document или window</strong>, который держит удалённые элементы; обработчики,
          которые не снимают при уничтожении компонента.
        </Text>
        <Text>
          <strong>Таймеры:</strong> setInterval, который не остановили, продолжает держать
          окружение.
        </Text>
        <Text>
          <strong>Глобальные переменные</strong> и разросшиеся кеши.{" "}
          <strong>Сторонние библиотеки</strong> без метода очистки.
        </Text>
        <Text>
          <strong>Поиск:</strong> во вкладке <strong>Memory</strong> DevTools сделать снимок и
          искать <strong>Detached</strong> элементы.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const cache = [];

function render() {
   const el = document.createElement("div");
   cache.push(el);              // ссылка не даёт освободить элемент
   document.body.append(el);
   el.remove();
}

render();
console.log(cache[0].isConnected);                   // false`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiDomMemoryLeaks: ArticleData = {
  id: "dom-memory-leaks",
  title: "Утечки памяти при работе с DOM",
  links: [
    readAbout(
      "управление памятью",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management",
    ),
    readAbout("поиск утечек", "https://developer.chrome.com/docs/devtools/memory-problems"),
  ],
  Body,
};
