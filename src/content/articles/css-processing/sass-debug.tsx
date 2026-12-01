import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>@debug</strong> печатает значение в консоль компилятора вместе с файлом и строкой.
          Для отладки.
        </Text>
        <Text>
          <strong>@warn</strong> печатает <strong>предупреждение со стеком вызовов</strong>,
          компиляция продолжается. Для устаревших или опасных вызовов.
        </Text>
        <Text>
          <strong>@error</strong> <strong>останавливает компиляцию</strong> с сообщением и стеком.
          Для проверки аргументов миксинов и функций.
        </Text>
        <Text>
          Эти директивы обрабатываются <strong>при компиляции</strong>, в CSS ничего не попадает.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@mixin size($value) {
   @if $value < 0 {
      @error "size must be positive, got #{$value}";
   }
   width: $value;
}

@debug "ширина: #{10px * 2}";   // DEBUG: ширина: 20px
@warn "устаревший миксин";      // WARNING: устаревший миксин`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassDebug: ArticleData = {
  id: "sass-debug",
  title: "@debug, @warn и @error",
  links: [
    readAbout("@debug", "https://sass-lang.com/documentation/at-rules/debug/"),
    readAbout("@warn", "https://sass-lang.com/documentation/at-rules/warn/"),
    readAbout("@error", "https://sass-lang.com/documentation/at-rules/error/"),
  ],
  Body,
};
