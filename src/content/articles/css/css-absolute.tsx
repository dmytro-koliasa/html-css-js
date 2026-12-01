import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Абсолютный</strong> элемент <strong>вынимается из потока</strong>: соседи ведут
          себя так, будто его нет.
        </Text>
        <Text>
          Он размещается свойствами top, right, bottom, left (или inset) относительно{" "}
          <strong>содержащего блока</strong>.
        </Text>
        <Text>
          Это <strong>ближайший позиционированный предок</strong> (position не static), а точнее его
          область padding. Также им становится предок с transform, filter, perspective, contain:
          paint и некоторыми другими свойствами.
        </Text>
        <Text>
          Если такого предка нет, отсчёт идёт от начального содержащего блока, то есть области
          размером с первый экран.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.card {
   position: relative;    /* точка отсчёта */
}

.card__badge {
   position: absolute;
   top: 8px;
   right: 8px;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssAbsolute: ArticleData = {
  id: "css-absolute",
  title: "position: absolute",
  links: [readAbout("position", "https://developer.mozilla.org/ru/docs/Web/CSS/position")],
  Body,
};
