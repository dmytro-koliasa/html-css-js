import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>gl.drawArrays(режим, начало, число)</strong> рисует примитивы в одном из режимов:
        </Text>
        <Text>
          <strong>POINTS</strong> отдельные точки. <strong>LINES</strong> пары вершин как отдельные
          отрезки. <strong>LINE_STRIP</strong> ломаная линия. <strong>LINE_LOOP</strong> замкнутая
          ломаная.
        </Text>
        <Text>
          <strong>TRIANGLES</strong> каждые три вершины это треугольник.{" "}
          <strong>TRIANGLE_STRIP</strong> полоса треугольников, где каждый новый использует две
          предыдущие вершины. <strong>TRIANGLE_FAN</strong> веер треугольников вокруг первой
          вершины.
        </Text>
        <Text>
          Для вывода по индексам есть <strong>drawElements</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<canvas id="c"></canvas>`}</CodeBlock>
        <CodeBlock>{`const gl = document.getElementById("c").getContext("webgl");

console.log([gl.POINTS, gl.LINES, gl.LINE_LOOP, gl.LINE_STRIP].join(" "));               // 0 1 2 3
console.log([gl.TRIANGLES, gl.TRIANGLE_STRIP, gl.TRIANGLE_FAN].join(" "));               // 4 5 6`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiWebglDrawModes: ArticleData = {
  id: "webgl-draw-modes",
  title: "Режимы рисования WebGL",
  links: [
    readAbout(
      "drawArrays",
      "https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/drawArrays",
    ),
  ],
  Body,
};
