import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Масштабирование объекта</strong> (scaling) это изменение его размера{" "}
          <strong>умножением координат вершин на коэффициент</strong>. Делается{" "}
          <strong>матрицей масштаба</strong>, которую передают в вершинный шейдер через uniform, или
          умножением в самом шейдере.
        </Text>
        <Text>
          <strong>Масштаб холста:</strong> размер буфера (<strong>canvas.width и height</strong>) и
          размер на странице (CSS) это разные вещи. Размер области вывода задаёт{" "}
          <strong>gl.viewport</strong>, а чёткость на плотных экранах обеспечивают умножением на{" "}
          <strong>devicePixelRatio</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const scaleMatrix = (sx, sy, sz) => [
   sx, 0, 0, 0,
   0, sy, 0, 0,
   0, 0, sz, 0,
   0, 0, 0, 1,
];

console.log(scaleMatrix(2, 2, 1).join(","));      // 2,0,0,0,0,2,0,0,0,0,1,0,0,0,0,1`}</CodeBlock>
        <CodeBlock>{`// skip: масштаб холста для плотных экранов
canvas.width = canvas.clientWidth * devicePixelRatio;
canvas.height = canvas.clientHeight * devicePixelRatio;
gl.viewport(0, 0, canvas.width, canvas.height);`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiWebglScaling: ArticleData = {
  id: "webgl-scaling",
  title: "Масштабирование в WebGL",
  links: [
    readAbout(
      "матрицы в WebGL",
      "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Matrix_math_for_the_web",
    ),
  ],
  Body,
};
