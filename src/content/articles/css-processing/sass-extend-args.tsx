import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>@extend не принимает аргументы</strong>: он только связывает селекторы.
        </Text>
        <Text>
          Если нужны параметры, используют <strong>@mixin</strong>.
        </Text>
        <Text>
          <strong>Совместить</strong> можно так: общая часть в placeholder с @extend, а изменяемая в
          миксине с аргументами.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`%button-base {
   padding: 8px 16px;
   border: 0;
}

@mixin button-color($bg) {
   background: $bg;
}

.button-red {
   @extend %button-base;
   @include button-color(red);
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassExtendArgs: ArticleData = {
  id: "sass-extend-args",
  title: "extend и аргументы",
  links: [
    readAbout("@extend", "https://sass-lang.com/documentation/at-rules/extend/"),
    readAbout("@mixin", "https://sass-lang.com/documentation/at-rules/mixin/"),
  ],
  Body,
};
