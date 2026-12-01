import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          В <strong>head</strong> лежат <strong>метаданные</strong>: сведения о странице и ресурсы
          для неё. Они не выводятся как содержимое.
        </Text>
        <Text>
          <strong>Можно:</strong> title, base, meta, link, style, script, noscript, template.
        </Text>
        <Text>
          <strong>title обычно обязателен, и он только один.</strong> Элемент base тоже не больше
          одного.
        </Text>
        <Text>
          <strong>Нельзя:</strong> видимое содержимое (div, p, img, текст). Встретив его, парсер{" "}
          <strong>сам закрывает head</strong>, и всё дальнейшее попадает в body.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<head>
   <meta charset="utf-8">
   <meta name="viewport" content="width=device-width, initial-scale=1">
   <title>Страница</title>
   <link rel="stylesheet" href="style.css">
   <script src="app.js" defer></script>
</head>`}</CodeBlock>
        <Text>Ошибка: после div тег meta окажется уже в body.</Text>
        <CodeBlock lang="html">{`<head>
   <title>Страница</title>
   <div>Привет</div>
   <meta name="description" content="Описание">
</head>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const headContent: ArticleData = {
  id: "head-content",
  title: "Содержимое head",
  links: [readAbout("head", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/head")],
  Body,
};
