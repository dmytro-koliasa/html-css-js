import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Шрифты по другому домену</strong> (например, с CDN) загружаются{" "}
          <strong>в режиме CORS</strong>: сервер обязан прислать{" "}
          <strong>Access-Control-Allow-Origin</strong>, иначе браузер{" "}
          <strong>откажется использовать шрифт</strong>, а в консоли будет ошибка. Для шрифтов того
          же источника заголовок не нужен.
        </Text>
        <Text>
          <strong>Проблема:</strong> шрифт скачался, но не применился, или предзагруженный файл{" "}
          <strong>не использован</strong>, потому что забыли <strong>crossorigin</strong>.
        </Text>
        <Text>
          <strong>Решения:</strong> настроить на сервере или CDN заголовок{" "}
          <strong>Access-Control-Allow-Origin</strong> (для нужных сайтов),{" "}
          <strong>хранить шрифты на своём домене</strong>, ставить <strong>crossorigin</strong> в
          preload.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`Access-Control-Allow-Origin: https://example.com`}</CodeBlock>
        <CodeBlock lang="html">{`<link rel="preload" href="https://cdn.example.net/brand.woff2" as="font" type="font/woff2" crossorigin>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceFontCors: ArticleData = {
  id: "font-cors",
  title: "CORS и загрузка шрифтов",
  links: [
    readAbout("CORS", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS"),
    readAbout("@font-face", "https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face"),
  ],
  Body,
};
