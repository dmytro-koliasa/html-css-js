import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          В Sass есть всё, что делает язык программированием: <strong>переменные</strong>,{" "}
          <strong>типы данных</strong> (числа, строки, цвета, списки, карты, логические значения,
          null), <strong>операторы</strong>, <strong>ветвления</strong> (@if) и{" "}
          <strong>циклы</strong> (@each, @for, @while), <strong>функции</strong> (@function,
          @return) и <strong>модули</strong>.
        </Text>
        <Text>
          <strong>Точность (precision):</strong> числа в Sass хранятся с высокой точностью, но при
          сравнении и выводе в CSS учитываются <strong>первые 10 знаков после запятой</strong>.
        </Text>
        <Text>
          <strong>Практический смысл:</strong> деления вроде 100% / 3 не дают расхождений в десятых
          долях пикселя, а результат не обрезается слишком рано.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@use "sass:math";

$columns: 3;

@for $i from 1 through $columns {
   .col-#{$i} {
      width: math.div(100%, $columns) * $i;
   }
}`}</CodeBlock>
        <CodeBlock lang="css">{`.col-1 { width: 33.3333333333%; }
.col-2 { width: 66.6666666667%; }
.col-3 { width: 100%; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassLanguage: ArticleData = {
  id: "sass-language",
  title: "Sass как язык программирования",
  links: [
    readAbout("документация Sass", "https://sass-lang.com/documentation/"),
    readAbout("числа", "https://sass-lang.com/documentation/values/numbers/"),
  ],
  Body,
};
