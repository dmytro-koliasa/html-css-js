import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Canvas</strong> это <strong>растровая область</strong>, в которой рисуют через
          JavaScript. Хранит только <strong>пиксели</strong>, объектов фигур не помнит. Хорош для
          игр, анимации с большим числом объектов, обработки изображений.
        </Text>
        <Text>
          <strong>SVG</strong> это <strong>векторная графика в виде DOM-элементов</strong>: каждая
          фигура это узел, на который можно повесить событие и стиль. Масштабируется без потерь и
          хорошо подходит для иконок, схем, графиков.
        </Text>
        <Text>
          <strong>Масштабирование:</strong> SVG чёткий при любом размере, canvas при растяжении
          размывается.
        </Text>
        <Text>
          <strong>События:</strong> в SVG на каждую фигуру, в canvas придётся определять, куда попал
          курсор, самому.
        </Text>
        <Text>
          <strong>Производительность:</strong> canvas лучше при <strong>тысячах</strong>{" "}
          изменяющихся объектов, SVG теряет скорость при большом числе узлов.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<canvas id="c" width="100" height="50"></canvas>

<svg width="100" height="50">
   <circle cx="25" cy="25" r="20" fill="tomato" />
</svg>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiCanvasVsSvg: ArticleData = {
  id: "canvas-vs-svg",
  title: "Canvas и SVG",
  links: [
    readAbout("Canvas API", "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API"),
    readAbout("SVG", "https://developer.mozilla.org/en-US/docs/Web/SVG"),
  ],
  Body,
};
