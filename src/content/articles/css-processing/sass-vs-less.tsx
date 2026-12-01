import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Переменные:</strong> в Sass <strong>$name</strong>, в Less <strong>@name</strong>.
        </Text>
        <Text>
          <strong>Модули:</strong> в Sass @use и @forward с пространствами имён. В Less подключение
          через @import.
        </Text>
        <Text>
          <strong>Логика:</strong> в Sass полноценные @if, @each, @for, @while и @function. В Less
          она строится на <strong>guard-условиях</strong> (when) и рекурсивных миксинах.
        </Text>
        <Text>
          <strong>Среда:</strong> Less работает на JavaScript и, помимо Node.js,{" "}
          <strong>может подключаться на страницу как less.js</strong>. Sass компилируется программой
          на Dart или в Node.js, прямо в браузере его не запускают.
        </Text>
        <Text>
          <strong>Плюсы Sass:</strong> активная разработка, богатый язык, популярность.{" "}
          <strong>Минусы:</strong> сложнее освоить; для простых задач избыточен.
        </Text>
        <Text>
          <strong>Плюсы Less:</strong> простой синтаксис, близкий к CSS. <strong>Минусы:</strong>{" "}
          меньше возможностей и меньше сообщество.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`// Sass
$color: tomato;
.a { color: $color; }`}</CodeBlock>
        <CodeBlock lang="less">{`// Less
@color: tomato;
.a { color: @color; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassVsLess: ArticleData = {
  id: "sass-vs-less",
  title: "Sass и Less",
  links: [
    readAbout("Sass", "https://sass-lang.com/documentation/"),
    readAbout("Less", "https://lesscss.org/features/"),
    readAbout("запуск Less", "https://lesscss.org/usage/"),
  ],
  Body,
};
