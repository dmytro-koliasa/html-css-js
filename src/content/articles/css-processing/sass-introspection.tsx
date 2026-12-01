import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Introspection</strong> это функции модуля <strong>sass:meta</strong>, которые{" "}
          <strong>спрашивают у Sass о нём самом</strong>.
        </Text>
        <Text>
          <strong>type-of()</strong> тип значения. <strong>variable-exists()</strong>,{" "}
          <strong>global-variable-exists()</strong>, <strong>function-exists()</strong>,{" "}
          <strong>mixin-exists()</strong> проверяют, объявлено ли имя. <strong>inspect()</strong>{" "}
          показывает значение как текст. <strong>get-function()</strong> и <strong>call()</strong>{" "}
          получают и вызывают функцию по имени. <strong>keywords()</strong> возвращает именованные
          аргументы.
        </Text>
        <Text>
          <strong>Зачем:</strong> писать универсальные библиотеки и проверять входные данные.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`@use "sass:meta";

$gap: 8px;
@mixin center { }

.a {
   type: meta.type-of($gap);
   has-var: meta.variable-exists(gap);
   has-mixin: meta.mixin-exists(center);
   shown: meta.inspect((a: 1));
}`}</CodeBlock>
        <CodeBlock lang="css">{`.a { type: number; has-var: true; has-mixin: true; shown: (a: 1); }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassIntrospection: ArticleData = {
  id: "sass-introspection",
  title: "Функции самопроверки",
  links: [readAbout("модуль meta", "https://sass-lang.com/documentation/modules/meta/")],
  Body,
};
