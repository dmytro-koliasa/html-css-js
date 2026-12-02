import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Микроформаты</strong> (hCard, hCalendar, hReview) размечают данные{" "}
          <strong>обычными классами</strong>: class="vcard", "fn". Словарь фиксирован и небольшой.
        </Text>
        <Text>
          <strong>Microdata</strong> размечает данные <strong>специальными атрибутами</strong>:{" "}
          <strong>itemscope, itemtype, itemprop</strong>. Использует словарь{" "}
          <strong>schema.org</strong>, который покрывает множество типов.
        </Text>
        <Text>
          <strong>Зачем:</strong> сделать смысл содержимого понятным <strong>машинам</strong>:
          поисковикам, ассистентам, чтобы получить <strong>расширенные сниппеты</strong> (рейтинг,
          цена, хлебные крошки).
        </Text>
        <Text>
          <strong>Google</strong> поддерживает microdata и RDFa, а рекомендует формат{" "}
          <strong>JSON-LD</strong>: он лежит отдельным блоком и проще в поддержке.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<div itemscope itemtype="https://schema.org/Product">
   <h1 itemprop="name">Горный велосипед</h1>
   <div itemprop="offers" itemscope itemtype="https://schema.org/Offer">
      <span itemprop="price" content="12000">12 000</span>
      <meta itemprop="priceCurrency" content="UAH">
   </div>
</div>`}</CodeBlock>
        <CodeBlock lang="html">{`<script type="application/ld+json">
{ "@context": "https://schema.org", "@type": "Product", "name": "Горный велосипед" }
</script>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoMicrodataMicroformats: ArticleData = {
  id: "microdata-microformats",
  title: "Microdata и микроформаты",
  links: [
    readAbout(
      "microdata",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/itemscope",
    ),
    readAbout("schema.org", "https://schema.org/docs/gs.html"),
  ],
  Body,
};
