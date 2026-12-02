import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>SEO</strong> (Search Engine Optimization) это{" "}
          <strong>
            оптимизация сайта, чтобы поисковые системы лучше находили и понимали его страницы
          </strong>{" "}
          и показывали их по подходящим запросам.
        </Text>
        <Text>
          <strong>Технические методы:</strong> доступность страниц для робота (robots.txt, sitemap,
          коды ответа), быстрая загрузка и адаптивность, HTTPS, чистые адреса,{" "}
          <strong>структурированные данные</strong>, правильные canonical и hreflang.
        </Text>
        <Text>
          <strong>Контентные:</strong> полезный и оригинальный текст, соответствующий запросам,
          понятные <strong>title, description и заголовки</strong>, описание картинок (alt).
        </Text>
        <Text>
          <strong>Внешние:</strong> ссылки с других сайтов.
        </Text>
        <Text>
          <strong>Для разработчика важно:</strong> контент должен быть в HTML (а не только
          собираться скриптом), страницы должны открываться по обычным ссылкам.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<head>
   <title>Купить велосипед в Киеве | Магазин</title>
   <meta name="description" content="Городские и горные велосипеды с доставкой.">
   <link rel="canonical" href="https://example.com/bikes/">
</head>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoSeoBasics: ArticleData = {
  id: "seo-basics",
  title: "Что такое SEO",
  links: [
    readAbout("SEO", "https://developer.mozilla.org/en-US/docs/Glossary/SEO"),
    readAbout(
      "основы SEO от Google",
      "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    ),
  ],
  Body,
};
