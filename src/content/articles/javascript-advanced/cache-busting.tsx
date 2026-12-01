import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Cache busting</strong> это приём, чтобы браузер{" "}
          <strong>загрузил новую версию файла</strong>, а не взял старую из кеша.
        </Text>
        <Text>
          <strong>Надёжный способ:</strong> <strong>хеш содержимого в имени файла</strong>{" "}
          (app.3f2a9c1e.js). Изменился файл, изменилось имя. Такие файлы можно кешировать{" "}
          <strong>на год</strong>.
        </Text>
        <Text>
          <strong>Параметр в адресе</strong> (app.js?v=2): проще, но некоторые прокси и CDN
          игнорируют строку запроса.
        </Text>
        <Text>
          <strong>HTML</strong> кешируют недолго, чтобы он всегда ссылался на актуальные имена
          файлов.
        </Text>
        <Text>
          Хеши добавляют <strong>сборщики</strong> (webpack, Vite).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<script src="/assets/app.3f2a9c1e.js"></script>
<link rel="stylesheet" href="/assets/style.7b1d44a0.css">`}</CodeBlock>
        <CodeBlock lang="text">{`Cache-Control: public, max-age=31536000, immutable`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedCacheBusting: ArticleData = {
  id: "cache-busting",
  title: "Cache busting",
  links: [
    readAbout("кеширование", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching"),
  ],
  Body,
};
