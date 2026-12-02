import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>rel="canonical"</strong> сообщает поисковику,{" "}
          <strong>какой адрес считать основным</strong>, когда одна и та же страница доступна по
          нескольким адресам (с параметрами, с www и без, версия для печати). Это{" "}
          <strong>сильный сигнал, а не жёсткая директива</strong>.
        </Text>
        <Text>
          <strong>rel="alternate" hreflang</strong> связывает{" "}
          <strong>языковые и региональные версии</strong> страницы. Каждая версия должна ссылаться
          на все остальные и на себя.
        </Text>
        <Text>
          <strong>rel="alternate" media</strong> указывает отдельную мобильную версию (старый
          подход).
        </Text>
        <Text>
          <strong>rel="prev" и rel="next"</strong> раньше показывали страницы пагинации как цепочку,
          но <strong>Google перестал их использовать</strong>. Страницы пагинации оставляют{" "}
          <strong>обычными ссылками</strong>, а каждую делают доступной и с собственным canonical.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<link rel="canonical" href="https://example.com/bikes/">

<link rel="alternate" hreflang="ru" href="https://example.com/ru/bikes/">
<link rel="alternate" hreflang="en" href="https://example.com/en/bikes/">
<link rel="alternate" hreflang="x-default" href="https://example.com/bikes/">`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoSeoCanonicalAlternate: ArticleData = {
  id: "seo-canonical-alternate",
  title: "canonical, alternate и prev/next",
  links: [
    readAbout(
      "canonical",
      "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
    ),
    readAbout(
      "hreflang",
      "https://developers.google.com/search/docs/specialty/international/localized-versions",
    ),
  ],
  Body,
};
