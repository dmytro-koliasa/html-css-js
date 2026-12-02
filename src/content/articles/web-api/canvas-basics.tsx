import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>По умолчанию</strong> canvas это{" "}
          <strong>невидимый прозрачный прямоугольник 300 на 150 пикселей</strong> без рамки и фона.
        </Text>
        <Text>
          <strong>Рамку</strong> задают в <strong>CSS</strong> (border), потому что на самом холсте
          рамки нет.
        </Text>
        <Text>
          <strong>Чтобы рисовать, нужен контекст:</strong> вызов{" "}
          <strong>canvas.getContext("2d")</strong> возвращает объект с методами рисования. Для 3D
          используют "webgl".
        </Text>
        <Text>
          <strong>Размер холста</strong> задают атрибутами <strong>width и height</strong> (он
          определяет число пикселей). Если менять размер только CSS, картинка растянется и станет
          размытой.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<canvas id="c" style="border: 1px solid black"></canvas>`}</CodeBlock>
        <CodeBlock>{`const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

console.log(canvas.width, canvas.height);             // 300 150
console.log(typeof ctx.fillRect);                     // function`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiCanvasBasics: ArticleData = {
  id: "canvas-basics",
  title: "Canvas по умолчанию и начало рисования",
  links: [
    readAbout(
      "canvas",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/canvas",
    ),
    readAbout(
      "getContext",
      "https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext",
    ),
  ],
  Body,
};
