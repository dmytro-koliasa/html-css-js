import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>CSS:</strong> transition и @keyframes для transform, opacity, fill, stroke.
        </Text>
        <Text>
          <strong>SMIL:</strong> элементы <strong>animate</strong> и{" "}
          <strong>animateTransform</strong> прямо внутри SVG. Работают и когда SVG подключён
          картинкой.
        </Text>
        <Text>
          <strong>JavaScript:</strong> requestAnimationFrame, Web Animations API или библиотеки,
          когда нужен сложный контроль.
        </Text>
        <Text>
          <strong>«Рисование» линии:</strong> анимируют stroke-dashoffset при stroke-dasharray,
          равном длине пути.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<svg viewBox="0 0 100 20">
   <circle cx="10" cy="10" r="8">
      <animate attributeName="cx" values="10;90;10" dur="2s" repeatCount="indefinite" />
   </circle>
</svg>`}</CodeBlock>
        <CodeBlock lang="css">{`path {
   stroke-dasharray: 300;
   stroke-dashoffset: 300;
   animation: draw 2s forwards;
}

@keyframes draw {
   to { stroke-dashoffset: 0; }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssSvgAnimation: ArticleData = {
  id: "svg-animation",
  title: "Анимация SVG",
  links: [
    readAbout("анимацию в SVG", "https://developer.mozilla.org/ru/docs/Web/SVG/Element/animate"),
  ],
  Body,
};
