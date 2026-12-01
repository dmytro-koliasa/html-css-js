import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Layout viewport</strong> это область,{" "}
          <strong>по которой строится раскладка</strong> страницы. Проценты и единицы vw считаются
          относительно неё, а @media с шириной сравнивается с размером окна браузера.
        </Text>
        <Text>
          <strong>Visual viewport</strong> это <strong>видимая часть страницы</strong> на экране.
          Она меняется при <strong>масштабировании щипком</strong> и появлении экранной клавиатуры.
        </Text>
        <Text>
          При увеличении <strong>visual viewport уменьшается</strong>, а раскладка остаётся прежней:
          страницу можно «двигать» внутри layout viewport.
        </Text>
        <Text>
          Узнать размер видимой области можно через <strong>window.visualViewport</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`window.innerWidth;            // layout viewport
document.documentElement.clientWidth;

window.visualViewport.width;  // visual viewport
window.visualViewport.scale;  // текущий масштаб щипком`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignViewports: ArticleData = {
  id: "viewports",
  title: "Visual и layout viewport",
  links: [
    readAbout(
      "viewport",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/CSSOM_view/Viewport_concepts",
    ),
    readAbout("VisualViewport", "https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport"),
  ],
  Body,
};
