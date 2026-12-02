import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>gzip</strong> это <strong>алгоритм сжатия данных без потерь</strong> (на основе
          DEFLATE). В вебе сервер сжимает ответ, а браузер <strong>распаковывает</strong>.
        </Text>
        <Text>
          <strong>Как работает в HTTP:</strong> браузер присылает{" "}
          <strong>Accept-Encoding: gzip</strong>, сервер отвечает с заголовком{" "}
          <strong>Content-Encoding: gzip</strong>.
        </Text>
        <Text>
          <strong>Для чего:</strong> <strong>HTML, CSS, JavaScript, JSON, SVG, XML</strong> и другой
          текст. Экономия обычно <strong>70–90%</strong> размера текста.
        </Text>
        <Text>
          <strong>Не для чего:</strong> уже сжатые форматы (JPEG, PNG, WebP, видео, WOFF2, ZIP), для
          них выигрыша нет.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`GET /app.js HTTP/1.1
Accept-Encoding: gzip, br`}</CodeBlock>
        <CodeBlock lang="http">{`HTTP/1.1 200 OK
Content-Type: text/javascript
Content-Encoding: gzip
Vary: Accept-Encoding`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceGzip: ArticleData = {
  id: "gzip",
  title: "gzip",
  links: [
    readAbout("сжатие", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression"),
  ],
  Body,
};
