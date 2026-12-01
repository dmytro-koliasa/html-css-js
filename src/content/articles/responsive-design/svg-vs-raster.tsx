import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Растровая</strong> графика (PNG, JPEG, WebP) хранит{" "}
          <strong>сетку пикселей</strong>: при увеличении становится размытой, вес растёт с
          разрешением.
        </Text>
        <Text>
          <strong>SVG</strong> это <strong>векторный формат</strong> на XML: фигуры, пути, текст
          описаны командами. Масштабируется <strong>без потери качества</strong>, вес не зависит от
          размера.
        </Text>
        <Text>
          <strong>SVG</strong> можно стилизовать CSS, менять и анимировать из JavaScript, он
          остаётся текстом и хорошо сжимается.
        </Text>
        <Text>
          <strong>Подходит:</strong> логотипы, иконки, схемы, графики. <strong>Не подходит:</strong>{" "}
          фотографии.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
   <circle cx="50" cy="50" r="40" fill="tomato" />
</svg>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignSvgVsRaster: ArticleData = {
  id: "svg-vs-raster",
  title: "SVG и растровая графика",
  links: [readAbout("SVG", "https://developer.mozilla.org/ru/docs/Web/SVG")],
  Body,
};
