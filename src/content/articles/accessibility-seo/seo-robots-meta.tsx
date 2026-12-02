import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Значение по умолчанию</strong> это <strong>all</strong>: индексировать страницу и
          ходить по её ссылкам, отдельно писать index и follow не нужно (их пишут для наглядности).{" "}
          <strong>noindex</strong> <strong>запрещает</strong> показывать страницу в поиске.
        </Text>
        <Text>
          <strong>nofollow</strong> просит <strong>не переходить по ссылкам страницы</strong>. Есть
          и другие значения: <strong>none</strong> (то же, что noindex и nofollow вместе),{" "}
          <strong>nosnippet</strong>.
        </Text>
        <Text>
          <strong>Где задаётся:</strong> мета-тегом <strong>robots</strong> в head или заголовком{" "}
          <strong>X-Robots-Tag</strong> (для файлов вроде PDF). Для одной ссылки есть{" "}
          <strong>rel="nofollow"</strong>, а также <strong>sponsored</strong> и <strong>ugc</strong>
          .
        </Text>
        <Text>
          <strong>Важно:</strong> чтобы робот увидел noindex, страница{" "}
          <strong>не должна быть закрыта в robots.txt</strong>, иначе он до неё не дойдёт.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<meta name="robots" content="noindex, follow">

<a href="https://other.example" rel="nofollow">Чужой сайт</a>
<a href="https://shop.example" rel="sponsored">Реклама</a>`}</CodeBlock>
        <CodeBlock lang="http">{`X-Robots-Tag: noindex`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoSeoRobotsMeta: ArticleData = {
  id: "seo-robots-meta",
  title: "index, follow, noindex и nofollow",
  links: [
    readAbout(
      "robots meta",
      "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag",
    ),
    readAbout(
      "rel nofollow",
      "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links",
    ),
  ],
  Body,
};
