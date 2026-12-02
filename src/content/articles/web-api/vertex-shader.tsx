import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Шейдер</strong> это небольшая программа на языке <strong>GLSL</strong>, которая
          выполняется <strong>на видеокарте</strong>.
        </Text>
        <Text>
          <strong>Вершинный шейдер</strong> запускается <strong>для каждой вершины</strong> фигуры.
          Его задача: вычислить <strong>положение вершины</strong> на экране (записать в{" "}
          <strong>gl_Position</strong>) и передать данные дальше фрагментному шейдеру.
        </Text>
        <Text>
          <strong>Что получает:</strong> <strong>attribute</strong> (данные вершины из буфера:
          координаты, цвет) и <strong>uniform</strong> (значения, общие для всех вершин: матрицы,
          время).
        </Text>
        <Text>
          <strong>Затем</strong> фрагментный шейдер решает цвет каждого пикселя.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="glsl">{`attribute vec2 position;
uniform float scale;

void main() {
   gl_Position = vec4(position * scale, 0.0, 1.0);
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiVertexShader: ArticleData = {
  id: "vertex-shader",
  title: "Вершинный шейдер",
  links: [
    readAbout(
      "шейдеры",
      "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Getting_started_with_WebGL",
    ),
  ],
  Body,
};
