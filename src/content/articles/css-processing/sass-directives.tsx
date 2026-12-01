import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Подключение:</strong> @use, @forward.
        </Text>
        <Text>
          <strong>Повторное использование:</strong> @mixin и @include, @function и @return, @extend.
        </Text>
        <Text>
          <strong>Управление потоком:</strong> @if, @else, @each, @for, @while.
        </Text>
        <Text>
          <strong>Селекторы:</strong> @at-root.
        </Text>
        <Text>
          <strong>Отладка:</strong> @debug, @warn, @error.
        </Text>
        <Text>
          <strong>@content</strong> передаёт блок кода внутрь миксина. Обычный @media и @supports
          можно <strong>вкладывать</strong> в правила.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@mixin center {
   display: flex;
   justify-content: center;
   align-items: center;
}

.hero {
   @include center;
}

@each $name, $color in (primary: blue, danger: red) {
   .text-#{$name} { color: $color; }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassDirectives: ArticleData = {
  id: "sass-directives",
  title: "Основные директивы Sass",
  links: [readAbout("правила Sass", "https://sass-lang.com/documentation/at-rules/")],
  Body,
};
