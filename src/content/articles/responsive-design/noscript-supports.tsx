import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>noscript</strong> содержит <strong>запасное содержимое</strong>, которое
          показывается, если JavaScript выключен или не поддерживается. Внутри head в нём разрешены
          только link, style и meta.
        </Text>
        <Text>
          <strong>@supports</strong> (feature queries) применяет стили{" "}
          <strong>только если браузер поддерживает</strong> указанное свойство, значение или
          селектор.
        </Text>
        <Text>
          <strong>Операторы:</strong> not, and, or. Проверка селектора:{" "}
          <strong>selector(...)</strong>.
        </Text>
        <Text>
          <strong>Зачем:</strong> безопасно использовать новые возможности CSS с запасным вариантом.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<noscript>
   <p>Для работы страницы включите JavaScript.</p>
</noscript>`}</CodeBlock>
        <CodeBlock lang="css">{`@supports (display: grid) and (gap: 16px) {
   .layout { display: grid; gap: 16px; }
}

@supports not (backdrop-filter: blur(4px)) {
   .modal { background: white; }
}

@supports selector(:has(a)) {
   .card:has(a) { cursor: pointer; }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignNoscriptSupports: ArticleData = {
  id: "noscript-supports",
  title: "noscript и @supports",
  links: [
    readAbout("noscript", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/noscript"),
    readAbout("@supports", "https://developer.mozilla.org/ru/docs/Web/CSS/@supports"),
  ],
  Body,
};
