import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Проверка:</strong> <strong>Rich Results Test</strong> (Google),{" "}
          <strong>Schema Markup Validator</strong> (schema.org), отчёты по улучшениям в{" "}
          <strong>Search Console</strong>.
        </Text>
        <Text>
          <strong>Что размечают в магазине</strong> (типы schema.org; Google описывает «Product
          snippets» и «Merchant listings»): <strong>Product</strong> (название, изображение,
          описание, артикул, бренд), <strong>Offer</strong> (цена, валюта, наличие),{" "}
          <strong>AggregateRating</strong> и <strong>Review</strong> (отзывы),{" "}
          <strong>BreadcrumbList</strong> (хлебные крошки), <strong>Organization</strong>{" "}
          (контакты), <strong>ItemList</strong> для каталогов.
        </Text>
        <Text>
          <strong>Другие способы внедрения:</strong> <strong>JSON-LD</strong> (рекомендуется,
          отдельный блок скрипта), <strong>RDFa</strong>, плагины и расширения CMS, генерация из
          данных на сервере.
        </Text>
        <Text>
          <strong>Правило:</strong> размечать только то, что <strong>есть на странице</strong> для
          пользователя.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<script type="application/ld+json">
{
   "@context": "https://schema.org",
   "@type": "Product",
   "name": "Горный велосипед",
   "offers": { "@type": "Offer", "price": "12000", "priceCurrency": "UAH", "availability": "https://schema.org/InStock" },
   "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "32" }
}
</script>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoMicrodataTools: ArticleData = {
  id: "microdata-tools",
  title: "Инструменты и разметка для магазина",
  links: [
    readAbout("Rich Results Test", "https://search.google.com/test/rich-results"),
    readAbout("Schema Markup Validator", "https://validator.schema.org/"),
    readAbout(
      "товары в Google",
      "https://developers.google.com/search/docs/appearance/structured-data/product",
    ),
  ],
  Body,
};
