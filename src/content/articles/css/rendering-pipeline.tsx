import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Parse:</strong> из HTML строится <strong>DOM</strong>, из CSS{" "}
          <strong>CSSOM</strong>.
        </Text>
        <Text>
          <strong>Style:</strong> для каждого элемента вычисляются итоговые стили.
        </Text>
        <Text>
          <strong>Layout:</strong> рассчитываются размеры и положение.
        </Text>
        <Text>
          <strong>Paint:</strong> элементы превращаются в пиксели.
        </Text>
        <Text>
          <strong>Composite:</strong> слои собираются в картинку на экране.
        </Text>
        <Text>
          Изменение width проходит layout, paint и composite; color обычно paint и composite;{" "}
          <strong>transform и opacity на своём слое только composite</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`box.style.width = '200px';                 // layout → paint → composite
box.style.color = 'red';                   // paint → composite
box.style.transform = 'translateX(10px)';  // composite`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssRenderingPipeline: ArticleData = {
  id: "rendering-pipeline",
  title: "Конвейер отрисовки",
  links: [
    readAbout(
      "путь отрисовки",
      "https://developer.mozilla.org/ru/docs/Web/Performance/Critical_rendering_path",
    ),
    readAbout("конвейер пикселей", "https://web.dev/articles/rendering-performance"),
  ],
  Body,
};
