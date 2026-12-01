import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Три фазы:</strong> <strong>погружение</strong> (eventPhase 1),{" "}
          <strong>цель</strong> (2), <strong>всплытие</strong> (3).
        </Text>
        <Text>
          <strong>stopPropagation()</strong> останавливает дальнейшее движение события.{" "}
          <strong>stopImmediatePropagation()</strong> ещё и не даёт сработать другим обработчикам на
          этом же элементе.
        </Text>
        <Text>
          <strong>preventDefault()</strong> отменяет <strong>действие браузера по умолчанию</strong>{" "}
          (переход по ссылке, отправку формы, смену флажка), а само событие продолжает всплывать.
        </Text>
        <Text>
          <strong>Не всплывают:</strong> focus и blur (вместо них focusin и focusout), mouseenter и
          mouseleave, load, unload, scroll (на элементах). Остальные большинство событий
          пользовательского ввода (click, keydown, input) всплывают. Проверить можно по{" "}
          <strong>event.bubbles</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<div id="outer"><div id="inner"><button id="btn">OK</button></div></div>
<input id="cb" type="checkbox">`}</CodeBlock>
        <CodeBlock>{`const log = [];
const outer = document.getElementById("outer");
const inner = document.getElementById("inner");

outer.addEventListener("click", () => log.push("outer"));
inner.addEventListener("click", (event) => {
   event.stopPropagation();
   log.push("inner");
});

document.getElementById("btn").click();
console.log(log);                           // ["inner"]

const cb = document.getElementById("cb");
cb.addEventListener("click", (event) => event.preventDefault());
cb.click();
console.log(cb.checked);                    // false`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiEventPhasesStop: ArticleData = {
  id: "event-phases-stop",
  title: "Фазы события, stopPropagation и preventDefault",
  links: [readAbout("интерфейс Event", "https://developer.mozilla.org/en-US/docs/Web/API/Event")],
  Body,
};
