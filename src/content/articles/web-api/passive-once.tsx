import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>passive: true</strong> обещает браузеру, что обработчик{" "}
          <strong>не вызовет preventDefault()</strong>. Для touchstart, touchmove и wheel браузер{" "}
          <strong>не ждёт JavaScript</strong> и сразу прокручивает: плавнее. Вызов preventDefault
          при этом <strong>игнорируется</strong> (в консоли предупреждение).
        </Text>
        <Text>
          В Chrome эти события на window, document и body <strong>пассивные по умолчанию</strong>.
        </Text>
        <Text>
          <strong>once: true</strong> <strong>снимает обработчик после первого вызова</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<button id="btn">OK</button>`}</CodeBlock>
        <CodeBlock>{`const btn = document.getElementById("btn");
let prevented;
let n = 0;

btn.addEventListener(
   "click",
   (event) => {
      event.preventDefault();
      prevented = event.defaultPrevented;
   },
   { passive: true },
);
btn.click();
console.log(prevented);                        // false

btn.addEventListener("click", () => n++, { once: true });
btn.click();
btn.click();
console.log(n);                                // 1`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiPassiveOnce: ArticleData = {
  id: "passive-once",
  title: "Параметры passive и once",
  links: [
    readAbout(
      "параметры addEventListener",
      "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener#options",
    ),
  ],
  Body,
};
