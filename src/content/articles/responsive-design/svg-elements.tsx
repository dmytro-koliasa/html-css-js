import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Корень:</strong> <strong>svg</strong> с атрибутом <strong>viewBox</strong>{" "}
          (система координат).
        </Text>
        <Text>
          <strong>Фигуры:</strong> rect, circle, ellipse, line, polyline, polygon и универсальный{" "}
          <strong>path</strong>.
        </Text>
        <Text>
          <strong>Группировка и повтор:</strong> <strong>g</strong> (группа), <strong>defs</strong>{" "}
          (описания без вывода), <strong>use</strong> (повторное использование), symbol.
        </Text>
        <Text>
          <strong>Текст:</strong> text и tspan. <strong>Оформление:</strong> linearGradient,
          radialGradient, clipPath, mask, filter. <strong>Изображение:</strong> image.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<svg viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">
   <defs>
      <linearGradient id="g"><stop offset="0" stop-color="gold" /><stop offset="1" stop-color="tomato" /></linearGradient>
   </defs>
   <g stroke="black">
      <rect x="5" y="5" width="50" height="50" fill="url(#g)" />
      <circle cx="90" cy="30" r="20" fill="none" />
   </g>
   <text x="5" y="58" font-size="8">Подпись</text>
</svg>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignSvgElements: ArticleData = {
  id: "svg-elements",
  title: "Основные элементы SVG",
  links: [
    readAbout("элементы SVG", "https://developer.mozilla.org/ru/docs/Web/SVG/Reference/Element"),
  ],
  Body,
};
