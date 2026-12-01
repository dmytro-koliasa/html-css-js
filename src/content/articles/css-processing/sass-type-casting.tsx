import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Число в строку:</strong> интерполяция <strong>#&#123;5&#125;px</strong> или
          сложение со строкой.
        </Text>
        <Text>
          <strong>Строка в число:</strong> встроенной функции <strong>нет</strong>. Сложение со
          строкой даёт снова строку, поэтому нужна своя функция.
        </Text>
        <Text>
          <strong>Единицы:</strong> чтобы <strong>добавить</strong>, умножьте на 1px. Чтобы{" "}
          <strong>убрать</strong>, разделите на 1px через math.div().
        </Text>
        <Text>
          <strong>Узнать тип:</strong> meta.type-of(). Узнать единицу: math.unit().
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@use "sass:math";

.a {
   to-string: "#{5}px";
   add-unit: 5 * 1px;
   remove-unit: math.div(10px, 1px);
   unit: math.unit(10px);
}`}</CodeBlock>
        <CodeBlock lang="css">{`.a { to-string: "5px"; add-unit: 5px; remove-unit: 10; unit: "px"; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassTypeCasting: ArticleData = {
  id: "sass-type-casting",
  title: "Преобразование типов",
  links: [
    readAbout("числа", "https://sass-lang.com/documentation/values/numbers/"),
    readAbout("строки", "https://sass-lang.com/documentation/values/strings/"),
  ],
  Body,
};
