import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Редиректы:</strong> <strong>301 и 308</strong> (постоянные) передают сигналы на
          новый адрес, <strong>302 и 307</strong> (временные) используют, пока адрес основной не
          изменился. Не делайте длинных цепочек.
        </Text>
        <Text>
          <strong>Sitemap</strong> это <strong>список адресов</strong> сайта в XML, который помогает
          роботу находить страницы. Особенно полезен для больших и новых сайтов.
        </Text>
        <Text>
          <strong>Адреса:</strong> понятные, <strong>человекочитаемые</strong>, на одном регистре и
          с дефисами, стабильные. Лишние параметры и дубли закрывают canonical.
        </Text>
        <Text>
          <strong>Коды:</strong> <strong>200</strong> страница есть. <strong>404 и 410</strong>{" "}
          страницы нет (410 говорит, что удалена навсегда). <strong>5xx</strong> временная ошибка
          сервера, при частых ошибках роботы реже заходят. Страница «ничего не найдено» с кодом 200
          (<strong>soft 404</strong>) считается ошибкой.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="xml">{`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
   <url>
      <loc>https://example.com/bikes/</loc>
      <lastmod>2026-12-01</lastmod>
   </url>
</urlset>`}</CodeBlock>
        <CodeBlock lang="http">{`HTTP/1.1 301 Moved Permanently
Location: https://example.com/new-page/`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoSeoTechnical: ArticleData = {
  id: "seo-technical",
  title: "Редиректы, sitemap, адреса и коды ответа",
  links: [
    readAbout(
      "перенаправления",
      "https://developers.google.com/search/docs/crawling-indexing/301-redirects",
    ),
    readAbout(
      "sitemap",
      "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview",
    ),
    readAbout(
      "коды ответа",
      "https://developers.google.com/search/docs/crawling-indexing/http-network-errors",
    ),
  ],
  Body,
};
