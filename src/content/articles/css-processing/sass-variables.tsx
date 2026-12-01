import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Переменная Sass</strong> это имя со знаком <strong>$</strong>, в котором хранится
          значение: цвет, число, строка, список, карта. Подставляется при компиляции.
        </Text>
        <Text>
          <strong>Область видимости:</strong> переменная внутри блока <strong>локальная</strong>.
          Переменные вне блоков глобальны для файла и модуля.
        </Text>
        <Text>
          <strong>!default</strong> задаёт значение, которое можно переопределить снаружи.{" "}
          <strong>!global</strong> присваивает глобальной переменной изнутри блока.
        </Text>
        <Text>
          <strong>Практики:</strong> держать переменные в отдельном файле (partial), называть по
          смыслу (<strong>$color-primary</strong>, а не $blue), разделять базовые значения и
          значения компонентов, не заводить переменную на каждое число.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`// _config.scss
$primary: #2c87ce !default;

// main.scss: переопределяем при подключении
@use "config" with ($primary: tomato);

.button {
   background: config.$primary;
}`}</CodeBlock>
        <CodeBlock lang="css">{`.button { background: tomato; }`}</CodeBlock>
        <CodeBlock lang="scss">{`$v: red;
.a { $v: blue; color: $v; }   // локальная
.b { color: $v; }             // глобальная`}</CodeBlock>
        <CodeBlock lang="css">{`.a { color: blue; }
.b { color: red; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassVariables: ArticleData = {
  id: "sass-variables",
  title: "Переменные Sass",
  links: [readAbout("переменные", "https://sass-lang.com/documentation/variables/")],
  Body,
};
