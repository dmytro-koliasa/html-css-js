import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Unicode</strong> это стандарт, который даёт каждому символу номер (
          <strong>code point</strong>). <strong>UTF-8</strong> и <strong>UTF-16</strong> это способы
          записать эти номера байтами.
        </Text>
        <Text>
          <strong>UTF-8:</strong> 1–4 байта на символ, латиница занимает 1 байт, совместим с ASCII.
          Основной формат в вебе. <strong>UTF-16:</strong> 2 или 4 байта. Так устроены{" "}
          <strong>строки JavaScript</strong>.
        </Text>
        <Text>
          <strong>Суррогатная пара:</strong> символы выше U+FFFF (эмодзи) записываются{" "}
          <strong>двумя 16-битными единицами</strong>.
        </Text>
        <Text>
          <strong>Проблемы:</strong> length считает единицы, а не символы; разворот и разрезание
          могут сломать пару; один символ можно записать по-разному, поэтому нужна{" "}
          <strong>нормализация</strong>; «визуальный символ» может состоять из нескольких code
          point.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const smile = "😀";
console.log(smile.length);                       // 2
console.log([...smile].length);                  // 1
console.log(smile.codePointAt(0).toString(16));  // 1f600
console.log(smile.charCodeAt(0).toString(16));   // d83d

console.log("é".normalize("NFD").length);   // 2
console.log("é" === "é");             // false
console.log("é" === "é".normalize()); // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsUnicode: ArticleData = {
  id: "unicode",
  title: "Unicode, UTF-8 и UTF-16",
  links: [
    readAbout(
      "строки и Unicode",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String",
    ),
  ],
  Body,
};
