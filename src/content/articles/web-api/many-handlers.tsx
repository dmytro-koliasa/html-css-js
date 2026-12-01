import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Тысяча обработчиков это обычно плохая идея.</strong>
        </Text>
        <Text>
          <strong>Память:</strong> каждый обработчик это функция и замыкание.
        </Text>
        <Text>
          <strong>Время:</strong> много вызовов addEventListener замедляет инициализацию и
          перестроение списков.
        </Text>
        <Text>
          <strong>Утечки:</strong> при удалении элементов забытые обработчики держат память.
        </Text>
        <Text>
          <strong>Решение:</strong> <strong>делегирование</strong>: один обработчик на контейнер.
          Для динамических списков это ещё и проще.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const list = document.createElement("ul");
let listeners = 0;

// плохо: на каждый элемент
for (let i = 0; i < 1000; i++) {
   const li = document.createElement("li");
   li.addEventListener("click", () => {});
   listeners++;
   list.append(li);
}
console.log(listeners);                  // 1000

// хорошо: один на контейнер
const delegated = document.createElement("ul");
delegated.addEventListener("click", () => {});
console.log(1);                          // 1`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiManyHandlers: ArticleData = {
  id: "many-handlers",
  title: "Много обработчиков на странице",
  links: [
    readAbout(
      "addEventListener",
      "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener",
    ),
  ],
  Body,
};
