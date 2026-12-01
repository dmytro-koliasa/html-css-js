import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Фиксированный</strong> элемент вынут из потока и закреплён{" "}
          <strong>относительно окна просмотра</strong>: при прокрутке остаётся на месте.
        </Text>
        <Text>
          <strong>Когда не работает как ожидается:</strong> если у предка есть{" "}
          <strong>transform, perspective, filter</strong>, backdrop-filter, contain: layout или
          paint либо will-change с ними, элемент привязывается <strong>к этому предку</strong>.
        </Text>
        <Text>При печати фиксированный элемент повторяется на каждой странице.</Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.toast {
   position: fixed;
   right: 16px;
   bottom: 16px;
}

.parent {
   transform: translateZ(0);  /* теперь .toast внутри «приклеен» к .parent */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssFixed: ArticleData = {
  id: "css-fixed",
  title: "position: fixed",
  links: [readAbout("position", "https://developer.mozilla.org/ru/docs/Web/CSS/position")],
  Body,
};
