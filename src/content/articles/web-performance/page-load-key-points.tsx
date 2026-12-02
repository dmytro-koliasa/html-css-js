import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Меньше данных:</strong> сжатие (gzip, Brotli), минификация, оптимизированные
          картинки и шрифты, удаление неиспользуемого кода.
        </Text>
        <Text>
          <strong>Меньше запросов и быстрее каждый:</strong> HTTP/2, CDN, кеширование,{" "}
          <strong>preconnect</strong> к чужим доменам.
        </Text>
        <Text>
          <strong>Правильный порядок:</strong> критические стили и скрипты первыми; остальное{" "}
          <strong>defer, async и lazy loading</strong>; не блокировать отрисовку.
        </Text>
        <Text>
          <strong>Стабильность:</strong> задавать размеры картинок, чтобы не было сдвигов макета.
        </Text>
        <Text>
          <strong>Измерять:</strong> Lighthouse и данные реальных пользователей, а не гадать.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<link rel="preconnect" href="https://cdn.example.com">
<link rel="stylesheet" href="/critical.css">
<img src="hero.webp" width="800" height="400" alt="Герой" fetchpriority="high">
<script src="/app.js" defer></script>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformancePageLoadKeyPoints: ArticleData = {
  id: "page-load-key-points",
  title: "Главное в оптимизации загрузки",
  links: [readAbout("производительность", "https://web.dev/learn/performance")],
  Body,
};
