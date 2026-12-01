import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Интерполяция</strong> <strong>#&#123;...&#125;</strong> вставляет значение
          выражения в текст: в селектор, имя свойства, строку, media query или имя правила.
        </Text>
        <Text>
          <strong>Когда нужна:</strong> там, где Sass не вычисляет выражения сам: в селекторах,
          названиях свойств, @media, в значениях пользовательских свойств (--name).
        </Text>
        <Text>
          В обычных значениях (<strong>width: $a + $b</strong>) она <strong>не нужна</strong>.
        </Text>
        <Text>
          Интерполяция превращает результат в <strong>строку без кавычек</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`$name: card;
$side: left;
$breakpoint: 600px;

.#{$name}__title {
   margin-#{$side}: 8px;
}

@media (min-width: #{$breakpoint}) {
   .#{$name} { padding: 16px; }
}

:root {
   --gap: #{$breakpoint / 10};
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassInterpolation: ArticleData = {
  id: "sass-interpolation",
  title: "Интерполяция #{}",
  links: [readAbout("интерполяция", "https://sass-lang.com/documentation/interpolation/")],
  Body,
};
