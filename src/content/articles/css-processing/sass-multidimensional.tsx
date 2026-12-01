import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Многомерный список</strong> это список списков: для строк и столбцов. Элемент
          достаётся <strong>вложенным вызовом nth()</strong>.
        </Text>
        <Text>
          <strong>Вложенные карты</strong> хранят группы: map.get($map, ключ1, ключ2) достаёт
          значение сразу из глубины.
        </Text>
        <Text>
          <strong>Обход:</strong> вложенные @each. Для карт можно сразу распаковать пару:{" "}
          <strong>@each $имя, $значения in $карта</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@use "sass:map";

$themes: (
   light: (bg: white, fg: black),
   dark: (bg: black, fg: white),
);

@each $name, $colors in $themes {
   .theme-#{$name} {
      background: map.get($colors, bg);
      color: map.get($themes, $name, fg);
   }
}`}</CodeBlock>
        <CodeBlock lang="css">{`.theme-light { background: white; color: black; }
.theme-dark { background: black; color: white; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassMultidimensional: ArticleData = {
  id: "sass-multidimensional",
  title: "Многомерные списки и карты",
  links: [readAbout("карты", "https://sass-lang.com/documentation/values/maps/")],
  Body,
};
