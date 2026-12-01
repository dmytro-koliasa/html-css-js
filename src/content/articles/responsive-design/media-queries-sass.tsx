import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Брейкпоинты</strong> хранят <strong>в одном месте</strong>: в карте Sass или
          переменных Less.
        </Text>
        <Text>
          Для запросов пишут <strong>миксин</strong> с @content, а вызывают его{" "}
          <strong>внутри компонента</strong>: стили для экранов лежат рядом с базовыми, а не в конце
          файла.
        </Text>
        <Text>
          <strong>Вложенный @media</strong> Sass сам выносит наверх. Это удобно, но одинаковые
          запросы в результате <strong>повторяются</strong>; при желании их объединяют сборочным
          инструментом.
        </Text>
        <Text>
          Названия точек лучше брать <strong>по размеру</strong> (md, lg), а не по устройству.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@use "sass:map";

$breakpoints: (md: 768px, lg: 1200px);

@mixin from($name) {
   @media (min-width: map.get($breakpoints, $name)) {
      @content;
   }
}

.card {
   padding: 8px;

   @include from(md) { padding: 16px; }
   @include from(lg) { padding: 24px; }
}`}</CodeBlock>
        <CodeBlock lang="css">{`.card { padding: 8px; }
@media (min-width: 768px) { .card { padding: 16px; } }
@media (min-width: 1200px) { .card { padding: 24px; } }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignMediaQueriesSass: ArticleData = {
  id: "media-queries-sass",
  title: "Media queries в Sass и Less",
  links: [
    readAbout("@content", "https://sass-lang.com/documentation/at-rules/mixin/#content-blocks"),
  ],
  Body,
};
