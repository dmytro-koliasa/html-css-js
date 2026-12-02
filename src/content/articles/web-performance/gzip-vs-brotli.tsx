import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Степень сжатия:</strong> Brotli обычно{" "}
          <strong>на десятки процентов эффективнее</strong> на текстовых ресурсах, главным образом
          за счёт <strong>встроенного словаря</strong> и более совершенного алгоритма.
        </Text>
        <Text>
          <strong>Скорость:</strong> на высоких уровнях Brotli <strong>медленнее сжимает</strong>{" "}
          (поэтому статику сжимают заранее). На средних уровнях по скорости сопоставим с gzip.
          Распаковка у обоих быстрая.
        </Text>
        <Text>
          <strong>Поддержка:</strong> gzip работает <strong>везде</strong>, Brotli{" "}
          <strong>в современных браузерах и только по HTTPS</strong>.
        </Text>
        <Text>
          <strong>Практика:</strong> отдавать <strong>Brotli, а для остальных gzip</strong> по
          заголовку Accept-Encoding.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="nginx">{`brotli on;
brotli_comp_level 5;
brotli_types text/css application/javascript application/json image/svg+xml;

gzip on;                    # запасной вариант`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceGzipVsBrotli: ArticleData = {
  id: "gzip-vs-brotli",
  title: "gzip и Brotli",
  links: [
    readAbout("сжатие", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression"),
  ],
  Body,
};
