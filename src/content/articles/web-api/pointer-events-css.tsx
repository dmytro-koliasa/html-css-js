import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>pointer-events</strong> управляет тем, может ли элемент быть{" "}
          <strong>целью событий указателя</strong> (мыши, касания, пера).
        </Text>
        <Text>
          <strong>none:</strong> элемент <strong>«прозрачен» для указателя</strong>: клики проходят
          сквозь него к элементам под ним. <strong>auto:</strong> обычное поведение.
        </Text>
        <Text>
          <strong>Применение:</strong> декоративные слои поверх контента, «отключённые» блоки,
          подсказки.
        </Text>
        <Text>
          <strong>Потомок может вернуть</strong> себе события значением <strong>auto</strong>.
        </Text>
        <Text>
          <strong>Примечание:</strong> none не убирает элемент из порядка табуляции, а для SVG есть
          дополнительные значения (visiblePainted и другие).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<style>
   #btn, #overlay { position: absolute; left: 0; top: 0; width: 100px; height: 50px; }
   #overlay { pointer-events: none; }
</style>
<button id="btn">B</button>
<div id="overlay"></div>`}</CodeBlock>
        <CodeBlock>{`const overlay = document.getElementById("overlay");

console.log(document.elementFromPoint(10, 10).id);   // btn

overlay.style.pointerEvents = "auto";
console.log(document.elementFromPoint(10, 10).id);   // overlay`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiPointerEventsCss: ArticleData = {
  id: "pointer-events-css",
  title: "CSS pointer-events",
  links: [
    readAbout("pointer-events", "https://developer.mozilla.org/en-US/docs/Web/CSS/pointer-events"),
  ],
  Body,
};
