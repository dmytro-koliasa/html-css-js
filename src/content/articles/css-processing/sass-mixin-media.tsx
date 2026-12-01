import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Внутри миксина можно написать <strong>@media</strong> и вставить переданный код через{" "}
          <strong>@content</strong>.
        </Text>
        <Text>
          Так получается один помощник для всех <strong>брейкпоинтов</strong>: правила пишутся рядом
          с компонентом, а не в конце файла.
        </Text>
        <Text>
          Точки останова хранят в <strong>карте</strong> и берут по имени.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`$breakpoints: (tablet: 768px, desktop: 1024px);

@mixin from($name) {
   @media (min-width: map-get($breakpoints, $name)) {
      @content;
   }
}

.card {
   padding: 8px;

   @include from(tablet) {
      padding: 16px;
   }
}`}</CodeBlock>
        <CodeBlock lang="css">{`.card { padding: 8px; }
@media (min-width: 768px) {
   .card { padding: 16px; }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassMixinMedia: ArticleData = {
  id: "sass-mixin-media",
  title: "Mixin с media",
  links: [
    readAbout("@content", "https://sass-lang.com/documentation/at-rules/mixin/#content-blocks"),
  ],
  Body,
};
