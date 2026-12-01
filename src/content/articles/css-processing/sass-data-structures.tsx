import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Список (list)</strong> это значения через пробел или запятую.{" "}
          <strong>Карта (map)</strong> это пары «ключ: значение». Подключаются модулями{" "}
          <strong>sass:list</strong> и <strong>sass:map</strong>.
        </Text>
        <Text>
          <strong>Методы списков:</strong> list.nth(), length(), append(), join(), index(),
          set-nth(), separator().
        </Text>
        <Text>
          <strong>Методы карт:</strong> map.get(), set(), merge(), remove(), has-key(), keys(),
          values(), deep-merge().
        </Text>
        <Text>
          <strong>Зачем:</strong> хранить брейкпоинты, цвета тем, размеры и по ним{" "}
          <strong>генерировать код</strong> через @each.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@use "sass:list";
@use "sass:map";

$sizes: 4px 8px 16px;
$colors: (primary: #2c87ce, danger: #ce2c52);

.a {
   second: list.nth($sizes, 2);
   count: list.length($sizes);
   primary: map.get($colors, primary);
   has: map.has-key($colors, danger);
}`}</CodeBlock>
        <CodeBlock lang="css">{`.a { second: 8px; count: 3; primary: #2c87ce; has: true; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassDataStructures: ArticleData = {
  id: "sass-data-structures",
  title: "Списки и карты",
  links: [
    readAbout("списки", "https://sass-lang.com/documentation/values/lists/"),
    readAbout("карты", "https://sass-lang.com/documentation/values/maps/"),
  ],
  Body,
};
