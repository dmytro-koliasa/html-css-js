import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Позиционные:</strong> по порядку объявления. <strong>Именованные:</strong> по
          имени, в любом порядке (<strong>$b: 9</strong>).
        </Text>
        <Text>
          <strong>Значение по умолчанию</strong> делает аргумент необязательным:{" "}
          <strong>$b: 2</strong>. Необязательные ставят <strong>в конец</strong>.
        </Text>
        <Text>
          <strong>Порядок:</strong> сначала позиционные, потом именованные. Позиционный после
          именованного <strong>вызовет ошибку</strong>.
        </Text>
        <Text>
          <strong>Произвольное число аргументов:</strong> <strong>$args...</strong> собирает
          остальные в список, а meta.keywords() достаёт переданные произвольные именованные.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@use "sass:meta";

@mixin box($width, $height: 10px, $rest...) {
   width: $width;
   height: $height;
   extra: length($rest);
}

.a { @include box(1px, 2px, 3px, 4px); }
.b { @include box($height: 5px, $width: 6px); }

@mixin options($args...) {
   keys: meta.inspect(meta.keywords($args));
}
.c { @include options($x: 1, $y: 2); }`}</CodeBlock>
        <CodeBlock lang="css">{`.a { width: 1px; height: 2px; extra: 2; }
.b { width: 6px; height: 5px; extra: 0; }
.c { keys: (x: 1, y: 2); }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassArguments: ArticleData = {
  id: "sass-arguments",
  title: "Аргументы миксинов и функций",
  links: [readAbout("аргументы", "https://sass-lang.com/documentation/at-rules/mixin/#arguments")],
  Body,
};
