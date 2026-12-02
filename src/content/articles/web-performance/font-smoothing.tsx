import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Типы:</strong> <strong>субпиксельное</strong> (LCD) использует цветные подпиксели
          и делает текст чётче, но с цветной каймой, <strong>полутоновое (grayscale)</strong>{" "}
          сглаживает серыми оттенками.
        </Text>
        <Text>
          <strong>Управление:</strong> стандартного свойства нет.{" "}
          <strong>-webkit-font-smoothing: antialiased</strong> и{" "}
          <strong>-moz-osx-font-smoothing: grayscale</strong> работают{" "}
          <strong>только на macOS</strong> и нестандартные. Есть text-rendering (optimizeLegibility,
          geometricPrecision).
        </Text>
        <Text>
          <strong>Проблемы:</strong> текст выглядит <strong>тоньше или толще</strong> на разных
          системах, светлый текст на тёмном фоне кажется жирнее, результат нельзя полностью
          контролировать.
        </Text>
        <Text>
          <strong>Метрики:</strong> сглаживание в основном меняет <strong>вид</strong>, а не
          размеры. Подгонка и округление на отдельных системах могут слегка менять ширину.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`body {
   -webkit-font-smoothing: antialiased;     /* macOS, Safari и Chrome */
   -moz-osx-font-smoothing: grayscale;      /* macOS, Firefox */
   text-rendering: optimizeLegibility;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceFontSmoothing: ArticleData = {
  id: "font-smoothing",
  title: "Сглаживание шрифтов",
  links: [readAbout("font-smooth", "https://developer.mozilla.org/en-US/docs/Web/CSS/font-smooth")],
  Body,
};
