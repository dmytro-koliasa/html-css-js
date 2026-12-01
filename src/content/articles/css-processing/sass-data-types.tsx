import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Типы:</strong> числа (с единицами), строки, цвета, логические значения (true и
          false), <strong>null</strong>, списки, карты, функции, вычисляемые значения (calc()).
        </Text>
        <Text>
          <strong>null</strong> это пустое значение. Свойство со значением null{" "}
          <strong>не попадает в CSS</strong>, в условиях оно считается ложным (как и false).
        </Text>
        <Text>
          <strong>Тип</strong> можно узнать через meta.type-of().
        </Text>
        <Text>
          <strong>optional</strong> типом данных <strong>не является</strong>: так называется флаг
          !optional у @extend.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@use "sass:meta";

$empty: null;

.a {
   color: $empty;                   // свойство пропущено
   number: meta.type-of(10px);
   string: meta.type-of("text");
   list: meta.type-of((1, 2));
   map: meta.type-of((a: 1));
}`}</CodeBlock>
        <CodeBlock lang="css">{`.a { number: number; string: string; list: list; map: map; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassDataTypes: ArticleData = {
  id: "sass-data-types",
  title: "Типы данных Sass",
  links: [readAbout("значения", "https://sass-lang.com/documentation/values/")],
  Body,
};
