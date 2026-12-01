import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>width</strong> ширина layout viewport (число или device-width).{" "}
          <strong>height</strong> высота (почти не используется).
        </Text>
        <Text>
          <strong>initial-scale</strong> начальное соотношение между шириной устройства и viewport,
          то есть начальный масштаб. <strong>minimum-scale</strong> и <strong>maximum-scale</strong>{" "}
          границы масштабирования. <strong>user-scalable</strong> разрешает или запрещает
          масштабирование (yes и no).
        </Text>
        <Text>
          <strong>viewport-fit</strong> (auto, contain, cover) определяет, как страница занимает
          экран с вырезом, например у iPhone. <strong>interactive-widget</strong> определяет, как на
          размеры влияет экранная клавиатура.
        </Text>
        <Text>
          <strong>Что на что влияет:</strong> width задаёт <strong>layout viewport</strong>.
          Масштаб, который пользователь меняет щипком, это <strong>visual viewport</strong>, а
          initial-scale и границы масштаба определяют его допустимые значения.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignViewportOptions: ArticleData = {
  id: "viewport-options",
  title: "Параметры meta viewport",
  links: [
    readAbout(
      "параметры",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport",
    ),
  ],
  Body,
};
