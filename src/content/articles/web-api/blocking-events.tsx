import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Блокирующим</strong> здесь удобно называть событие, обработчик которого{" "}
          <strong>останавливает стандартное действие или работу страницы</strong>.
        </Text>
        <Text>
          <strong>Отмена действия (preventDefault):</strong> submit (отправка формы), click по
          ссылке, keydown, contextmenu, dragstart, а также wheel, touchstart и touchmove, если
          обработчик не пассивный.
        </Text>
        <Text>
          <strong>Блокировка прокрутки:</strong> непассивные обработчики wheel и touchmove
          заставляют браузер <strong>ждать JavaScript</strong> перед прокруткой.
        </Text>
        <Text>
          <strong>Блокировка потока:</strong> любой долгий синхронный обработчик замораживает
          страницу. Диалоги alert, confirm и prompt тоже останавливают выполнение.
        </Text>
        <Text>
          <strong>beforeunload</strong> может запросить подтверждение закрытия страницы.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<form id="f"><input name="q" value="x"><button>Go</button></form>`}</CodeBlock>
        <CodeBlock>{`const form = document.getElementById("f");
let prevented;

form.addEventListener("submit", (event) => {
   event.preventDefault();             // страница не перезагрузится
   prevented = event.defaultPrevented;
});

form.requestSubmit();
console.log(prevented);                // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiBlockingEvents: ArticleData = {
  id: "blocking-events",
  title: "События, которые блокируют",
  links: [
    readAbout(
      "отмена событий",
      "https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault",
    ),
  ],
  Body,
};
