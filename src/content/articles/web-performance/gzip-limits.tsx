import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Минимум:</strong> у gzip есть <strong>постоянные накладные расходы</strong>{" "}
          (заголовок и контрольная сумма, около 18 байт). У очень <strong>маленьких файлов</strong>{" "}
          результат может оказаться <strong>больше</strong> исходного. Поэтому серверы сжимают
          только файлы <strong>от определённого размера</strong> (часто от нескольких сотен байт до
          килобайта).
        </Text>
        <Text>
          <strong>Сжатые данные ещё раз:</strong> повторное сжатие <strong>ничего не даёт</strong> и
          может немного <strong>увеличить</strong> размер, а процессор тратится зря. Поэтому
          изображения, видео и архивы не сжимают заново.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`async function gzipSize(bytes) {
   const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("gzip"));
   return (await new Response(stream).arrayBuffer()).byteLength;
}

const tiny = new TextEncoder().encode("hi");
gzipSize(tiny).then((n) => console.log(n > tiny.length));        // true`}</CodeBlock>
        <CodeBlock lang="nginx">{`gzip on;
gzip_min_length 1024;
gzip_types text/css application/javascript application/json image/svg+xml;`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceGzipLimits: ArticleData = {
  id: "gzip-limits",
  title: "Минимальный размер и повторное сжатие",
  links: [
    readAbout("gzip", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression"),
  ],
  Body,
};
