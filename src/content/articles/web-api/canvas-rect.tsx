import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>fillRect(x, y, w, h)</strong> рисует <strong>закрашенный</strong> прямоугольник
          цветом fillStyle.
        </Text>
        <Text>
          <strong>strokeRect(x, y, w, h)</strong> рисует <strong>только контур</strong> цветом
          strokeStyle и толщиной lineWidth.
        </Text>
        <Text>
          <strong>clearRect(x, y, w, h)</strong> <strong>стирает</strong> область до прозрачности.
        </Text>
        <Text>
          Координаты считаются от <strong>левого верхнего угла</strong>, ось y направлена вниз.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<canvas id="c" width="100" height="50"></canvas>`}</CodeBlock>
        <CodeBlock>{`const ctx = document.getElementById("c").getContext("2d");

ctx.fillStyle = "tomato";
ctx.fillRect(10, 10, 30, 20);

ctx.strokeStyle = "navy";
ctx.lineWidth = 2;
ctx.strokeRect(50, 10, 30, 20);

console.log(ctx.getImageData(20, 20, 1, 1).data.join(","));   // 255,99,71,255
console.log(ctx.getImageData(60, 20, 1, 1).data.join(","));   // 0,0,0,0

ctx.clearRect(0, 0, 100, 50);
console.log(ctx.getImageData(20, 20, 1, 1).data.join(","));   // 0,0,0,0`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiCanvasRect: ArticleData = {
  id: "canvas-rect",
  title: "Прямоугольники на canvas",
  links: [
    readAbout(
      "fillRect",
      "https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/fillRect",
    ),
  ],
  Body,
};
