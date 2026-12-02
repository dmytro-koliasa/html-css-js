import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Признаки:</strong> <strong>тяжёлые</strong> несжатые и неминифицированные файлы,{" "}
          <strong>огромные картинки</strong> без современных форматов и размеров,{" "}
          <strong>блокирующие скрипты</strong> в head, <strong>много запросов</strong>, нет{" "}
          <strong>кеширования</strong> и <strong>CDN</strong>, лишние сторонние скрипты и шрифты,{" "}
          <strong>сдвиги макета</strong>, долгая обработка на главном потоке.
        </Text>
        <Text>
          <strong>Как заметить:</strong> низкие оценки в Lighthouse, водопад запросов с задержками в
          WebPageTest, длинные задачи в Performance, большой вес страницы.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- до -->
<script src="jquery.js"></script>
<script src="slider.js"></script>
<img src="photo-4000px.png">

<!-- после -->
<script src="app.min.js" defer></script>
<img src="photo-800.webp" width="800" height="600" loading="lazy" alt="Фото">`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceNonOptimizedPage: ArticleData = {
  id: "non-optimized-page",
  title: "Неоптимизированная страница",
  links: [readAbout("производительность", "https://web.dev/learn/performance")],
  Body,
};
