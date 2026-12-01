import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Плотность пикселей</strong> (<strong>PPI</strong>, пикселей на дюйм) показывает,{" "}
          <strong>сколько физических точек экрана приходится на дюйм</strong>. <strong>DPI</strong>{" "}
          (точек на дюйм) исторически относится к печати и сканированию, но в вебе их часто
          используют как синонимы.
        </Text>
        <Text>
          <strong>Влияние на графику:</strong> растровая картинка с фиксированным числом пикселей на
          экране высокой плотности <strong>выглядит размытой</strong>, потому что браузер
          растягивает её.
        </Text>
        <Text>
          <strong>Решение:</strong> давать картинки <strong>в большем разрешении</strong> (в 2 и 3
          раза) и объявлять варианты через srcset, image-set() или media queries. Конкретный вариант
          выбирает <strong>браузер</strong>. Векторную графику (SVG) это не затрагивает.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- плотность каждого варианта объявлена, выбирает браузер -->
<img src="photo.jpg"
     srcset="photo.jpg 1x, photo@2x.jpg 2x"
     width="400" height="300" alt="Фото">`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignPixelDensity: ArticleData = {
  id: "pixel-density",
  title: "Плотность пикселей",
  links: [
    readAbout(
      "resolution",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/resolution",
    ),
  ],
  Body,
};
