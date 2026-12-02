import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Контраст</strong> это <strong>разница в яркости</strong> текста и фона.
          Недостаточный контраст делает текст нечитаемым для людей со слабым зрением и при ярком
          свете.
        </Text>
        <Text>
          <strong>Требования WCAG (уровень AA):</strong> <strong>4.5 к 1</strong> для обычного
          текста, <strong>3 к 1</strong> для крупного текста (от 18pt, это примерно 24px, или от
          14pt жирного, примерно 18.5px) и для элементов интерфейса. <strong>AAA:</strong> 7 к 1 для
          обычного текста.
        </Text>
        <Text>
          <strong>Инструменты:</strong> <strong>DevTools</strong> (в подсказке цвета),{" "}
          <strong>WebAIM Contrast Checker</strong>, расширения <strong>axe</strong> и{" "}
          <strong>WAVE</strong>, <strong>Lighthouse</strong>,{" "}
          <strong>Colour Contrast Analyser</strong>.
        </Text>
        <Text>
          <strong>Не передавайте смысл только цветом.</strong>
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const luminance = (r, g, b) => {
   const channel = (c) => {
      c /= 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
   };
   return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

const contrast = (a, b) => {
   const [hi, lo] = [luminance(...a), luminance(...b)].sort((x, y) => y - x);
   return (hi + 0.05) / (lo + 0.05);
};

console.log(contrast([0, 0, 0], [255, 255, 255]).toFixed(1));        // 21.0
console.log(contrast([119, 119, 119], [255, 255, 255]).toFixed(2));  // 4.48`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoColorContrast: ArticleData = {
  id: "color-contrast",
  title: "Контраст",
  links: [
    readAbout("контраст", "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"),
    readAbout("WebAIM Contrast Checker", "https://webaim.org/resources/contrastchecker/"),
  ],
  Body,
};
