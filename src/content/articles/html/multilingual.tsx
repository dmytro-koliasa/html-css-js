import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Язык документа задаёт атрибут <strong>lang</strong> на html, а язык отдельного фрагмента
          тот же lang на нужном элементе. Значение это тег BCP 47: ru, en-GB.
        </Text>
        <Text>
          Для каждой языковой версии удобно делать <strong>отдельный адрес</strong> и связывать
          версии через <strong>link rel="alternate" hreflang</strong>.
        </Text>
        <Text>
          В списке hreflang <strong>каждая версия указывает все версии, включая себя</strong>, с
          полными адресами. <strong>x-default</strong> это вариант для остальных языков.
        </Text>
        <Text>
          Для языков с письмом справа налево добавляют <strong>dir="rtl"</strong>.
        </Text>
        <Text>
          <strong>Примечание:</strong> Google определяет язык не по lang и hreflang, а по тексту
          страницы.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<html lang="ru">
<head>
   <link rel="alternate" hreflang="ru" href="https://example.com/ru/">
   <link rel="alternate" hreflang="en" href="https://example.com/en/">
   <link rel="alternate" hreflang="x-default" href="https://example.com/">
</head>
<body>
   <p>Он сказал: <q lang="en">Hello</q></p>
   <p lang="he" dir="rtl">שלום</p>
</body>
</html>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const multilingual: ArticleData = {
  id: "multilingual",
  title: "Многоязычные страницы",
  links: [
    readAbout("lang", "https://developer.mozilla.org/ru/docs/Web/HTML/Global_attributes/lang"),
    readAbout(
      "hreflang",
      "https://developers.google.com/search/docs/specialty/international/localized-versions",
    ),
  ],
  Body,
};
