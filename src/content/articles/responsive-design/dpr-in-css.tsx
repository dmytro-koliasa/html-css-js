import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Стандартный способ:</strong> признак <strong>resolution</strong> с единицами{" "}
          <strong>dppx</strong> (точек на CSS-пиксель), <strong>x</strong>, dpi, dpcm.
        </Text>
        <Text>
          <strong>Старый способ:</strong> -webkit-min-device-pixel-ratio. Нестандартный, но его ещё
          встречают.
        </Text>
        <Text>
          <strong>Когда нужно:</strong> подставить фоновую картинку{" "}
          <strong>повышенной чёткости</strong> и применять тонкие линии (например, 0.5px) только
          там, где экран это отобразит.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.logo {
   background-image: url("logo.png");
}

@media (min-resolution: 2dppx) {
   .logo {
      background-image: url("logo@2x.png");
      background-size: 100px 40px;
   }
}

.line {
   border-bottom: 1px solid;
}

@media (min-resolution: 2dppx) {
   .line { border-bottom-width: 0.5px; }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignDprInCss: ArticleData = {
  id: "dpr-in-css",
  title: "Проверка DPR в CSS",
  links: [
    readAbout(
      "resolution",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/resolution",
    ),
  ],
  Body,
};
