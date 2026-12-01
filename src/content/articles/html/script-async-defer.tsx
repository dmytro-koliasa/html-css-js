import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>{"<script>"}</strong>: разбор HTML <strong>останавливается</strong>, пока скрипт
          загружается и выполняется.
        </Text>
        <Text>
          <strong>async</strong>: загружается параллельно с разбором и выполняется{" "}
          <strong>сразу, как только загрузился</strong>. Порядок не гарантирован.
        </Text>
        <Text>
          <strong>defer</strong>: загружается параллельно, а выполняется{" "}
          <strong>после разбора документа, по порядку</strong>, перед событием DOMContentLoaded.
        </Text>
        <Text>
          <strong>Примечание:</strong> на встроенные обычные скрипты async и defer не действуют.
          Скрипты с type="module" ведут себя как defer без всякого атрибута.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- нужен немедленно, блокирует разбор -->
<script src="critical.js"></script>

<!-- независимый скрипт, например аналитика -->
<script src="analytics.js" async></script>

<!-- зависят от DOM и друг от друга: выполнятся по порядку -->
<script src="library.js" defer></script>
<script src="app.js" defer></script>

<!-- модуль: отложен по умолчанию -->
<script type="module" src="main.js"></script>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const scriptAsyncDefer: ArticleData = {
  id: "script-async-defer",
  title: "script, async и defer",
  links: [readAbout("script", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/script")],
  Body,
};
