import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Brotli</strong> это <strong>алгоритм сжатия от Google</strong> (RFC 7932) со{" "}
          <strong>встроенным словарём</strong> частых слов HTML, CSS и JavaScript. Обычно сжимает{" "}
          <strong>заметно лучше gzip</strong>.
        </Text>
        <Text>
          <strong>В HTTP:</strong> Content-Encoding: <strong>br</strong>.
        </Text>
        <Text>
          <strong>Поддержка:</strong> все современные браузеры, но <strong>только по HTTPS</strong>:
          браузеры не предлагают br по обычному HTTP.
        </Text>
        <Text>
          <strong>Применение:</strong> статические файлы{" "}
          <strong>сжимают заранее на высоком уровне</strong> (11), динамические на среднем (4–5).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`GET /app.js HTTP/1.1
Accept-Encoding: gzip, deflate, br`}</CodeBlock>
        <CodeBlock lang="http">{`HTTP/1.1 200 OK
Content-Encoding: br
Vary: Accept-Encoding`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceBrotli: ArticleData = {
  id: "brotli",
  title: "Brotli",
  links: [
    readAbout("Brotli", "https://developer.mozilla.org/en-US/docs/Glossary/Brotli_compression"),
    readAbout("поддержка Brotli", "https://caniuse.com/brotli"),
  ],
  Body,
};
