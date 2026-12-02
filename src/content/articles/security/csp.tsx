import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>CSP</strong> это политика, которую сайт задаёт заголовком{" "}
          <strong>Content-Security-Policy</strong>:{" "}
          <strong>с каких источников страница может загружать и выполнять</strong> скрипты, стили,
          картинки, фреймы и подключения.
        </Text>
        <Text>
          <strong>Зачем:</strong> <strong>ограничить ущерб от XSS</strong>. Даже если злоумышленник
          вставил на страницу скрипт, браузер не станет его выполнять, если он не разрешён
          политикой.
        </Text>
        <Text>
          <strong>Директивы:</strong> <strong>default-src</strong>, <strong>script-src</strong>,{" "}
          <strong>style-src</strong>, <strong>img-src</strong>, <strong>connect-src</strong>,{" "}
          <strong>frame-ancestors</strong>, <strong>object-src</strong>.
        </Text>
        <Text>
          <strong>Как внедрять:</strong> начать с режима{" "}
          <strong>Content-Security-Policy-Report-Only</strong> (только отчёты), затем включить.
          Лучше избегать <strong>'unsafe-inline'</strong>: для встроенных скриптов использовать{" "}
          <strong>nonce</strong> или хеши.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`Content-Security-Policy:
   default-src 'self';
   script-src 'self' https://cdn.example.com 'nonce-r4nd0m';
   img-src 'self' data:;
   object-src 'none';
   frame-ancestors 'self'`}</CodeBlock>
        <CodeBlock lang="html">{`<script nonce="r4nd0m">/* разрешён */</script>
<script>/* заблокирован */</script>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securityCsp: ArticleData = {
  id: "csp",
  title: "Content Security Policy",
  links: [readAbout("CSP", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP")],
  Body,
};
