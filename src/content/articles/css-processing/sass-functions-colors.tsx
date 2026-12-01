import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Встроенные функции</strong> разделены на модули: <strong>sass:math</strong>,{" "}
          <strong>sass:string</strong>, <strong>sass:list</strong>, <strong>sass:map</strong>,{" "}
          <strong>sass:color</strong>, <strong>sass:selector</strong>, <strong>sass:meta</strong>.
          Подключаются через @use "sass:имя".
        </Text>
        <Text>
          <strong>Глобальные функции без модуля</strong> (darken(), nth(), map-get()){" "}
          <strong>устарели</strong> и будут удалены в Dart Sass 3.0.
        </Text>
        <Text>
          <strong>Цвета:</strong> color.adjust() меняет компоненты на величину,{" "}
          <strong>color.scale()</strong> на долю от возможного, <strong>color.mix()</strong>{" "}
          смешивает два цвета, <strong>color.change()</strong> задаёт значение,{" "}
          <strong>color.channel()</strong> читает компонент.
        </Text>
        <Text>
          <strong>Темнее и светлее:</strong> darken() и lighten() устарели. Меняйте светлоту через
          color.adjust() или смешивайте с чёрным и белым через color.mix().
        </Text>
        <Text>
          <strong>Операции с цветами:</strong> сложение и вычитание самих цветов не поддерживаются,
          используйте функции.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@use "sass:color";

$base: #2c87ce;

.dark   { color: color.adjust($base, $lightness: -10%, $space: hsl); }
.light  { color: color.mix(white, $base, 20%); }
.faded  { color: color.change($base, $alpha: 0.5); }`}</CodeBlock>
        <CodeBlock lang="css">{`.dark { color: rgb(35.024, 107.46, 163.976); }
.light { color: rgb(86.2, 159, 215.8); }
.faded { color: rgba(44, 135, 206, 0.5); }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassFunctionsColors: ArticleData = {
  id: "sass-functions-colors",
  title: "Функции Sass и цвета",
  links: [
    readAbout("встроенные модули", "https://sass-lang.com/documentation/modules/"),
    readAbout("модуль color", "https://sass-lang.com/documentation/modules/color/"),
  ],
  Body,
};
