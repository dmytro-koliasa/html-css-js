import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Актуальный формат:</strong> <strong>WOFF2</strong>. Поддерживается всеми
          современными браузерами (кроме Opera Mini), сжат алгоритмом <strong>Brotli</strong> и
          сжимается примерно <strong>на 30% лучше WOFF</strong>.
        </Text>
        <Text>
          <strong>WOFF</strong> (другой алгоритм сжатия) нужен только как запасной вариант для очень
          старых браузеров. <strong>TTF и OTF</strong> это несжатые форматы, их перед отдачей
          сжимают gzip или Brotli на сервере. <strong>EOT</strong> (только старые Internet Explorer)
          и <strong>SVG-шрифты</strong> устарели.
        </Text>
        <Text>
          <strong>Поддерживают сжатие:</strong> WOFF и WOFF2 внутри файла.{" "}
          <strong>Не поддерживают:</strong> TTF, OTF.
        </Text>
        <Text>
          <strong>woff и woff2 одним словом:</strong> WOFF2 это <strong>компактнее</strong>.
        </Text>
        <Text>
          <strong>Opera Mini</strong> в режиме Extreme <strong>веб-шрифты не использует</strong>,
          поэтому для неё нужен хороший <strong>запасной шрифт</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`@font-face {
   font-family: "Brand";
   src: url("brand.woff2") format("woff2"),
        url("brand.woff") format("woff");   /* запасной вариант */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceFontFormats: ArticleData = {
  id: "font-formats",
  title: "Форматы шрифтов",
  links: [
    readAbout("форматы шрифтов", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fonts/WOFF"),
    readAbout("поддержка WOFF2", "https://caniuse.com/woff2"),
  ],
  Body,
};
