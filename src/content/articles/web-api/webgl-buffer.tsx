import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Буфер</strong> это <strong>область памяти видеокарты</strong>, где хранятся
          данные: координаты вершин, цвета, индексы.
        </Text>
        <Text>
          <strong>Типы:</strong> <strong>ARRAY_BUFFER</strong> (данные вершин),{" "}
          <strong>ELEMENT_ARRAY_BUFFER</strong> (индексы вершин).
        </Text>
        <Text>
          <strong>Порядок:</strong> createBuffer, затем bindBuffer, затем bufferData (передача
          данных, обычно из <strong>Float32Array</strong>).
        </Text>
        <Text>
          <strong>Подсказка использования:</strong> <strong>STATIC_DRAW</strong> (задаётся один
          раз), <strong>DYNAMIC_DRAW</strong> (часто меняется), <strong>STREAM_DRAW</strong> (почти
          каждый кадр).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<canvas id="c"></canvas>`}</CodeBlock>
        <CodeBlock>{`const gl = document.getElementById("c").getContext("webgl");

const vertices = new Float32Array([0, 0.5, -0.5, -0.5, 0.5, -0.5]);

const buffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

console.log(gl.getBufferParameter(gl.ARRAY_BUFFER, gl.BUFFER_SIZE));   // 24
console.log(gl.getBufferParameter(gl.ARRAY_BUFFER, gl.BUFFER_USAGE) === gl.STATIC_DRAW);   // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiWebglBuffer: ArticleData = {
  id: "webgl-buffer",
  title: "Буфер в WebGL",
  links: [
    readAbout(
      "буферы",
      "https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/bufferData",
    ),
  ],
  Body,
};
