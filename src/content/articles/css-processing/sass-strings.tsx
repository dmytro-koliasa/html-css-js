import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Строковые функции живут в модуле <strong>sass:string</strong>.
        </Text>
        <Text>
          <strong>length()</strong> длина. <strong>index()</strong> позиция подстроки.{" "}
          <strong>slice()</strong> срез. <strong>to-upper-case()</strong> и{" "}
          <strong>to-lower-case()</strong> регистр. <strong>insert()</strong> вставка.{" "}
          <strong>quote()</strong> и <strong>unquote()</strong> добавляют и убирают кавычки.{" "}
          <strong>unique-id()</strong> случайное имя.
        </Text>
        <Text>
          Строки в Sass <strong>нумеруются с единицы</strong>.
        </Text>
        <Text>
          Строки бывают <strong>в кавычках</strong> и <strong>без кавычек</strong>; от этого зависит
          вид результата.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@use "sass:string";

.a {
   length: string.length("abc");
   index: string.index("hello", "ll");
   slice: string.slice("hello", 2, 3);
   upper: string.to-upper-case("abc");
   plain: string.unquote("12px");
}`}</CodeBlock>
        <CodeBlock lang="css">{`.a { length: 3; index: 3; slice: "el"; upper: "ABC"; plain: 12px; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassStrings: ArticleData = {
  id: "sass-strings",
  title: "Строковые функции",
  links: [readAbout("модуль string", "https://sass-lang.com/documentation/modules/string/")],
  Body,
};
