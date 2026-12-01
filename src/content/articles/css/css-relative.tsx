import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Элемент с <strong>position: relative</strong> смещается{" "}
          <strong>относительно собственного обычного положения</strong>.
        </Text>
        <Text>
          <strong>Место в потоке сохраняется:</strong> соседи не сдвигаются.
        </Text>
        <Text>
          Чаще всего relative используют, чтобы стать точкой отсчёта для абсолютных потомков или
          включить z-index.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.label {
   position: relative;
   top: -2px;      /* на 2px выше своего обычного места */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssRelative: ArticleData = {
  id: "css-relative",
  title: "position: relative",
  links: [readAbout("position", "https://developer.mozilla.org/ru/docs/Web/CSS/position")],
  Body,
};
