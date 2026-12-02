import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Пути:</strong> beginPath, moveTo, lineTo, arc, quadraticCurveTo, bezierCurveTo,
          closePath, затем <strong>fill</strong> или <strong>stroke</strong>.
        </Text>
        <Text>
          <strong>Текст:</strong> fillText и strokeText. <strong>Картинки:</strong>{" "}
          <strong>drawImage</strong>.
        </Text>
        <Text>
          <strong>Заливка и стили:</strong> цвета, <strong>градиенты</strong>{" "}
          (createLinearGradient), <strong>шаблоны</strong> (createPattern), тени, прозрачность.
        </Text>
        <Text>
          <strong>Преобразования:</strong> translate, rotate, scale, <strong>save и restore</strong>{" "}
          сохраняют и возвращают состояние. <strong>Пиксели:</strong> getImageData и putImageData.
        </Text>
        <Text>
          <strong>Дополнительно:</strong> обрезка (clip), режимы наложения, анимация через
          requestAnimationFrame.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<canvas id="c" width="100" height="50"></canvas>`}</CodeBlock>
        <CodeBlock>{`const ctx = document.getElementById("c").getContext("2d");

ctx.beginPath();
ctx.arc(50, 25, 20, 0, Math.PI * 2);
ctx.fillStyle = "gold";
ctx.fill();
console.log(ctx.isPointInPath(50, 25));                // true

ctx.save();
ctx.translate(10, 10);
ctx.rotate(Math.PI / 4);
ctx.fillText("Привет", 0, 0);
ctx.restore();

const gradient = ctx.createLinearGradient(0, 0, 100, 0);
gradient.addColorStop(0, "red");
gradient.addColorStop(1, "blue");`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiCanvasShapes: ArticleData = {
  id: "canvas-shapes",
  title: "Что ещё можно рисовать на canvas",
  links: [
    readAbout(
      "рисование фигур",
      "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Drawing_shapes",
    ),
  ],
  Body,
};
