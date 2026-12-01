import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Композитный слой</strong> это часть страницы, отрисованная отдельно. Видеокарта
          может <strong>двигать и смешивать</strong> слои без перерисовки.
        </Text>
        <Text>
          <strong>Вынести в слой:</strong> will-change: transform или opacity, трёхмерная
          трансформация вроде translateZ(0).
        </Text>
        <Text>
          <strong>Сами получают слой</strong> (зависит от браузера): корень страницы, video, canvas
          с аппаратным ускорением, элементы с 3D-трансформациями и активными анимациями transform и
          opacity.
        </Text>
        <Text>
          <strong>Каждый слой занимает память</strong>, поэтому лишние слои вредят.
        </Text>
        <Text>
          <strong>Отладка:</strong> в Chrome DevTools панель <strong>Layers</strong> и опция Layer
          borders во вкладке Rendering.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.drawer {
   will-change: transform;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCompositeLayers: ArticleData = {
  id: "composite-layers",
  title: "Композитные слои",
  links: [
    readAbout(
      "свойства композитора",
      "https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count",
    ),
  ],
  Body,
};
