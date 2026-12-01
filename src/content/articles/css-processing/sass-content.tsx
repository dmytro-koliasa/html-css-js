import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>@content</strong> внутри миксина вставляет{" "}
          <strong>блок кода, переданный при вызове</strong> через @include.
        </Text>
        <Text>Так делают миксины-обёртки: для media queries, состояний (:hover), префиксов.</Text>
        <Text>
          Миксин может <strong>передавать аргументы</strong> в блок: @content(10px), а при вызове их
          принимает <strong>using ($x)</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@mixin hover {
   &:hover { @content; }
}

.link {
   @include hover {
      color: red;
   }
}`}</CodeBlock>
        <CodeBlock lang="css">{`.link:hover { color: red; }`}</CodeBlock>
        <CodeBlock lang="scss">{`@mixin gap($size) {
   @content($size * 2);
}

.box {
   @include gap(5px) using ($double) {
      margin: $double;
   }
}`}</CodeBlock>
        <CodeBlock lang="css">{`.box { margin: 10px; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassContent: ArticleData = {
  id: "sass-content",
  title: "@content",
  links: [
    readAbout("@content", "https://sass-lang.com/documentation/at-rules/mixin/#content-blocks"),
  ],
  Body,
};
