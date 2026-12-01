import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Layout thrashing</strong> (пробуксовка раскладки) это ситуация, когда код{" "}
          <strong>чередует чтение геометрии и запись стилей</strong> в цикле. Каждое чтение
          заставляет браузер <strong>немедленно пересчитать раскладку</strong>, хотя без этого он бы
          сделал это один раз за кадр.
        </Text>
        <Text>
          <strong>Что вызывает пересчёт при чтении:</strong> offsetWidth, offsetHeight, offsetTop,
          clientWidth, clientHeight, scrollTop, scrollHeight, getBoundingClientRect(),
          getComputedStyle(), innerWidth и другие.
        </Text>
        <Text>
          <strong>Это не бесконечный цикл</strong>, а лишняя работа на каждой итерации, которая в
          списках из сотен элементов заметно тормозит.
        </Text>
        <Text>
          <strong>Как избежать:</strong> <strong>сначала прочитать всё, потом записать</strong>;
          вынести чтение из цикла; менять классы; использовать requestAnimationFrame.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<div id="wrap" style="width: 200px">
   <div class="box"></div><div class="box"></div><div class="box"></div>
</div>`}</CodeBlock>
        <CodeBlock>{`const wrap = document.getElementById("wrap");
const boxes = [...document.querySelectorAll(".box")];

// плохо: чтение offsetWidth после каждой записи вызывает пересчёт
boxes.forEach((box) => {
   box.style.width = wrap.offsetWidth / 2 + "px";
});
console.log(boxes.map((b) => b.style.width));       // ["100px","100px","100px"]

// хорошо: одно чтение, затем записи
const half = wrap.offsetWidth / 2;
boxes.forEach((box) => {
   box.style.width = half + 10 + "px";
});
console.log(boxes.map((b) => b.style.width));       // ["110px","110px","110px"]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiLayoutThrashing: ArticleData = {
  id: "layout-thrashing",
  title: "Layout thrashing",
  links: [
    readAbout(
      "forced reflow",
      "https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing",
    ),
  ],
  Body,
};
