import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>title</strong> это заголовок страницы в результатах поиска и во вкладке. Он должен
          быть <strong>уникальным, точным и коротким</strong>, главное в начале.
        </Text>
        <Text>
          <strong>description</strong> это описание страницы. Поисковик{" "}
          <strong>может показать его в сниппете</strong> вместо текста со страницы, поэтому он
          влияет на клики. Текст должен быть живым и честным. Текст должен быть живым и честным.
        </Text>
        <Text>
          <strong>h1 и поток заголовков:</strong> заголовки показывают{" "}
          <strong>структуру страницы</strong> и тему разделов. Обычно один h1 с главной темой,
          дальше h2 и h3 по порядку, без пропусков уровней.
        </Text>
        <Text>
          <strong>img и alt:</strong> alt описывает картинку <strong>словами</strong>. Поисковик по
          нему понимает содержимое, а изображение может попасть в поиск по картинкам. Пустой alt
          оставляют только у декоративных картинок.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<title>Ремонт велосипедов: цены и сроки</title>
<meta name="description" content="Ремонт тормозов, колёс и трансмиссии за 1 день.">

<h1>Ремонт велосипедов</h1>
   <h2>Цены</h2>
   <h2>Сроки</h2>

<img src="brake.jpg" alt="Дисковый тормоз велосипеда в разборе">`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoSeoTitleHeadingsAlt: ArticleData = {
  id: "seo-title-headings-alt",
  title: "title, description, заголовки и alt для SEO",
  links: [
    readAbout("title", "https://developers.google.com/search/docs/appearance/title-link"),
    readAbout("snippet", "https://developers.google.com/search/docs/appearance/snippet"),
  ],
  Body,
};
