import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>robots.txt</strong> это файл в <strong>корне сайта</strong>, в котором описано,{" "}
          <strong>какие разделы поисковым роботам можно сканировать</strong>.
        </Text>
        <Text>
          <strong>Директивы:</strong> <strong>User-agent</strong> (для какого робота),{" "}
          <strong>Disallow</strong> (запретить путь), <strong>Allow</strong> (разрешить исключение),{" "}
          <strong>Sitemap</strong> (адрес карты сайта).
        </Text>
        <Text>
          <strong>Важно:</strong> это <strong>просьба о сканировании, а не защита</strong>: файл
          публичный, а закрытые страницы всё равно могут попасть в индекс, если на них есть ссылки.
          Для запрета индексации используют <strong>noindex</strong>, для секретов аутентификацию.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`User-agent: *
Disallow: /admin/
Disallow: /cart/
Allow: /admin/help/

Sitemap: https://example.com/sitemap.xml`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoRobotsTxt: ArticleData = {
  id: "robots-txt",
  title: "robots.txt",
  links: [
    readAbout(
      "robots.txt",
      "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
    ),
  ],
  Body,
};
