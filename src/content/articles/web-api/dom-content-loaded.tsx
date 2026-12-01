import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>DOMContentLoaded</strong> срабатывает, когда{" "}
          <strong>HTML полностью разобран и DOM построен</strong>, и после выполнения скриптов
          defer. Он <strong>не ждёт</strong> картинки, а также асинхронные скрипты и подресурсы.
        </Text>
        <Text>
          <strong>load</strong> ждёт <strong>все ресурсы</strong>, поэтому приходит позже.
        </Text>
        <Text>
          <strong>Почему важно:</strong> с этого момента безопасно искать элементы и вешать
          обработчики, не дожидаясь тяжёлых картинок.
        </Text>
        <Text>
          <strong>$(document).ready()</strong> в jQuery это то же, что DOMContentLoaded, но с
          проверкой: если документ <strong>уже готов</strong>, функция выполняется{" "}
          <strong>сразу</strong>. У обычного события такой проверки нет, поэтому подписка после
          наступления события никогда не сработает.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`function ready(fn) {
   if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
   } else {
      fn();
   }
}

ready(() => console.log("готово"));        // готово`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiDomContentLoaded: ArticleData = {
  id: "dom-content-loaded",
  title: "DOMContentLoaded и document.ready",
  links: [
    readAbout(
      "DOMContentLoaded",
      "https://developer.mozilla.org/en-US/docs/Web/API/Document/DOMContentLoaded_event",
    ),
  ],
  Body,
};
