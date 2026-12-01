import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Повесить:</strong> <strong>addEventListener</strong> (рекомендуется, можно
          несколько на событие, есть опции), свойство <strong>element.onclick = функция</strong>{" "}
          (один обработчик, новый заменяет старый), <strong>атрибут HTML onclick="..."</strong>{" "}
          (смешивает разметку и код).
        </Text>
        <Text>
          <strong>Снять:</strong> <strong>removeEventListener</strong> с{" "}
          <strong>той же функцией и теми же флагами capture</strong>: анонимная новая функция не
          удалит ничего. Через <strong>&#123; once: true &#125;</strong> обработчик снимается сам.
          Через <strong>&#123; signal &#125;</strong> все такие обработчики снимает{" "}
          <strong>controller.abort()</strong>. Свойству присваивают null.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<button id="btn">OK</button>`}</CodeBlock>
        <CodeBlock>{`const btn = document.getElementById("btn");
let n = 0;

const handler = () => n++;
btn.addEventListener("click", handler);
btn.click();
btn.removeEventListener("click", handler);
btn.click();
console.log(n);                                        // 1

btn.addEventListener("click", () => n++);
btn.removeEventListener("click", () => n++);           // другая функция: не удалится
btn.click();
console.log(n);                                        // 2

const controller = new AbortController();
btn.addEventListener("click", () => n++, { signal: controller.signal });
controller.abort();                                    // этот обработчик снят
btn.click();
console.log(n);                                        // 3`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiListenersAttachDetach: ArticleData = {
  id: "listeners-attach-detach",
  title: "Способы повесить и снять обработчик",
  links: [
    readAbout(
      "addEventListener",
      "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener",
    ),
    readAbout(
      "removeEventListener",
      "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener",
    ),
  ],
  Body,
};
