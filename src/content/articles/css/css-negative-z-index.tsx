import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Отрицательный z-index</strong> опускает элемент{" "}
          <strong>под обычное содержимое</strong> своего контекста наложения.
        </Text>
        <Text>
          Но элемент <strong>не уходит ниже фона</strong> того элемента, который создал этот
          контекст.
        </Text>
        <Text>
          <strong>Применение:</strong> декоративный фон или подложка из псевдоэлемента.
        </Text>
        <Text>
          <strong>Примечание:</strong> элемент под содержимым может не получать клики.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.card {
   position: relative;
   isolation: isolate;      /* подложка не провалится за карточку */
}

.card::before {
   content: "";
   position: absolute;
   inset: 0;
   z-index: -1;
   background: gold;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssNegativeZIndex: ArticleData = {
  id: "css-negative-z-index",
  title: "Отрицательный z-index",
  links: [readAbout("z-index", "https://developer.mozilla.org/ru/docs/Web/CSS/z-index")],
  Body,
};
