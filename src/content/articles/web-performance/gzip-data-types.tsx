import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Лучше всего:</strong> <strong>текст с повторяющимися фрагментами</strong>: HTML,
          CSS, JS, JSON, SVG, XML. Алгоритм находит повторы (<strong>LZ77</strong>) и записывает
          частые символы короткими кодами (<strong>Хаффман</strong>).
        </Text>
        <Text>
          <strong>Хуже всего:</strong> <strong>уже сжатые данные</strong> (JPEG, PNG, MP4, ZIP,
          WOFF2) и <strong>случайные данные</strong> (шифрованные): в них нет повторов, остаётся
          только лишний служебный заголовок.
        </Text>
        <Text>
          <strong>Почему:</strong> сжатие убирает <strong>избыточность</strong>. Чем её больше, тем
          больше выигрыш.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`async function gzipSize(bytes) {
   const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("gzip"));
   return (await new Response(stream).arrayBuffer()).byteLength;
}

const text = new TextEncoder().encode("<li>пункт</li>".repeat(500));
const random = crypto.getRandomValues(new Uint8Array(4000));

gzipSize(text).then((n) => console.log(n < text.length / 10));          // true
gzipSize(random).then((n) => console.log(n >= random.length));          // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceGzipDataTypes: ArticleData = {
  id: "gzip-data-types",
  title: "Какие данные хорошо сжимаются",
  links: [
    readAbout(
      "сжатие в HTTP",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression",
    ),
  ],
  Body,
};
