import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Стили для печати задают <strong>типом носителя print</strong>: либо блоком @media print,
          либо атрибутом <strong>media="print"</strong> у ссылки на файл.
        </Text>
        <Text>
          <strong>Типичные правки:</strong> скрыть меню, кнопки и рекламу, поставить чёрный текст на
          белом фоне, показать адреса ссылок, управлять разрывами страниц.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<link rel="stylesheet" href="print.css" media="print">`}</CodeBlock>
        <CodeBlock lang="css">{`@media print {
   nav, .ads { display: none; }

   body {
      color: black;
      background: white;
   }

   a[href]::after {
      content: " (" attr(href) ")";
   }

   h2 { break-after: avoid; }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignPrintStyles: ArticleData = {
  id: "print-styles",
  title: "Стили для печати",
  links: [readAbout("@media", "https://developer.mozilla.org/ru/docs/Web/CSS/@media")],
  Body,
};
