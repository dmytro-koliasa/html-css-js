import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>preload:</strong> ресурс <strong>нужен на этой странице скоро</strong>, загрузить
          как можно раньше с высоким приоритетом.
        </Text>
        <Text>
          <strong>prefetch:</strong> ресурс <strong>понадобится на следующей странице</strong>,
          загрузить в свободное время с низким приоритетом.
        </Text>
        <Text>
          <strong>prerender:</strong> подготовить <strong>целую следующую страницу</strong> заранее.
          Старое значение rel="prerender" устарело, сейчас используют{" "}
          <strong>Speculation Rules</strong>.
        </Text>
        <Text>
          <strong>async:</strong> скачать скрипт без блокировки и выполнить{" "}
          <strong>сразу, как загрузится</strong>. <strong>defer:</strong> выполнить{" "}
          <strong>после разбора документа, по порядку</strong>.
        </Text>
        <Text>
          <strong>Как проверять:</strong> вкладка <strong>Network</strong> (приоритет, источник
          запроса, попадание в кеш), <strong>WebPageTest</strong> (водопад),{" "}
          <strong>Lighthouse</strong>, замеры метрик до и после, медленная сеть.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<link rel="preload" href="/fonts/brand.woff2" as="font" type="font/woff2" crossorigin>
<link rel="prefetch" href="/next-page.js">

<script type="speculationrules">
   { "prerender": [{ "urls": ["/next-page"] }] }
</script>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceResourceHints: ArticleData = {
  id: "resource-hints",
  title: "preload, prefetch, prerender, async и defer",
  links: [
    readAbout(
      "preload",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload",
    ),
    readAbout(
      "prefetch",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/prefetch",
    ),
    readAbout(
      "Speculation Rules",
      "https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API",
    ),
  ],
  Body,
};
