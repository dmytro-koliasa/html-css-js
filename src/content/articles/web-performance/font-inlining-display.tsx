import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Встраивание шрифта в CSS через base64 это плохая практика:</strong> файл{" "}
          <strong>на треть больше</strong>; CSS блокирует отрисовку, и{" "}
          <strong>шрифт тянется вместе с ним</strong>; он <strong>не кешируется отдельно</strong> и
          скачивается целиком, даже если не нужен; нельзя использовать unicode-range по частям.
        </Text>
        <Text>
          <strong>Как отдавать правильно:</strong> <strong>отдельные файлы WOFF2</strong>,
          длительное кеширование (<strong>Cache-Control: immutable</strong>),{" "}
          <strong>preload</strong> для главных шрифтов, <strong>подмножества</strong>.
        </Text>
        <Text>
          <strong>font-display</strong> задаёт, как показывать текст, пока шрифт грузится:{" "}
          <strong>auto</strong> (решает браузер), <strong>block</strong> (текст скрыт, затем шрифт),{" "}
          <strong>swap</strong> (сразу запасной, потом шрифт), <strong>fallback</strong> (короткая
          скрытая пауза, шрифт только если успел), <strong>optional</strong> (шрифт используется
          только если уже в кеше).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`@font-face {
   font-family: "Brand";
   src: url("/fonts/brand.woff2") format("woff2");
   font-display: swap;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceFontInliningDisplay: ArticleData = {
  id: "font-inlining-display",
  title: "Встраивание шрифтов и font-display",
  links: [
    readAbout(
      "font-display",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display",
    ),
  ],
  Body,
};
