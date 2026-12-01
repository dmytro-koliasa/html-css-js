import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>@mixin</strong> <strong>копирует</strong> свои объявления в каждое место, где его
          подключили через @include. Принимает <strong>аргументы</strong> и работает внутри @media.
        </Text>
        <Text>
          <strong>@extend</strong> <strong>не копирует код</strong>: он добавляет селектор в уже
          существующее правило, и стили описаны один раз. Аргументов нет.
        </Text>
        <Text>
          <strong>Mixin:</strong> больше CSS, зато предсказуемо. <strong>Extend:</strong> меньше
          CSS, но порядок и селекторы могут оказаться неожиданными.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@mixin badge($color) {
   padding: 4px 8px;
   background: $color;
}

.a { @include badge(red); }
.b { @include badge(blue); }

%message { padding: 8px; border: 1px solid; }
.error   { @extend %message; color: red; }
.success { @extend %message; color: green; }`}</CodeBlock>
        <CodeBlock lang="css">{`.a { padding: 4px 8px; background: red; }
.b { padding: 4px 8px; background: blue; }

.success, .error { padding: 8px; border: 1px solid; }
.error { color: red; }
.success { color: green; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassMixinVsExtend: ArticleData = {
  id: "sass-mixin-vs-extend",
  title: "Mixin и extend",
  links: [
    readAbout("@mixin", "https://sass-lang.com/documentation/at-rules/mixin/"),
    readAbout("@extend", "https://sass-lang.com/documentation/at-rules/extend/"),
  ],
  Body,
};
