import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Атрибут transform</strong> принимает функции{" "}
          <strong>translate, rotate, scale, skewX, skewY, matrix</strong>. Они применяются{" "}
          <strong>справа налево</strong>, то есть в порядке записи к системе координат.
        </Text>
        <Text>
          <strong>CSS transform</strong> работает и для SVG-элементов. Точку отсчёта задают{" "}
          <strong>transform-origin</strong>, а <strong>transform-box</strong> определяет, к чему она
          относится (по умолчанию к области вида).
        </Text>
        <Text>
          <strong>viewBox и preserveAspectRatio</strong> управляют масштабом и вписыванием всего
          рисунка.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<rect width="40" height="20" transform="translate(10 10) rotate(30)" />`}</CodeBlock>
        <CodeBlock lang="css">{`.arrow {
   transform-box: fill-box;      /* отсчёт от самого элемента */
   transform-origin: center;
   transform: rotate(45deg);
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignSvgTransform: ArticleData = {
  id: "svg-transform",
  title: "Трансформации SVG",
  links: [
    readAbout(
      "transform",
      "https://developer.mozilla.org/ru/docs/Web/SVG/Reference/Attribute/transform",
    ),
    readAbout("transform-box", "https://developer.mozilla.org/en-US/docs/Web/CSS/transform-box"),
  ],
  Body,
};
