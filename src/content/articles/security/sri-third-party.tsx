import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Риск:</strong> скрипт с чужого сервера (CDN) может быть <strong>подменён</strong>,
          и тогда злоумышленник выполнит код на вашем сайте.
        </Text>
        <Text>
          <strong>Subresource Integrity (SRI):</strong> атрибут <strong>integrity</strong> со{" "}
          <strong>значением хеша</strong> файла. Браузер{" "}
          <strong>сверяет скачанный файл с хешем</strong> и{" "}
          <strong>не выполняет его, если он изменился</strong>. Для чужого домена нужен{" "}
          <strong>crossorigin="anonymous"</strong>.
        </Text>
        <Text>
          <strong>Дополнительно:</strong> <strong>CSP</strong> с ограничением источников,{" "}
          <strong>хранение копии на своём сервере</strong>, закрепление версии, минимум сторонних
          скриптов, наблюдение за изменениями.
        </Text>
        <Text>
          <strong>Хеш можно получить</strong> командой openssl или готовым инструментом.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<script
   src="https://code.jquery.com/jquery-3.7.1.min.js"
   integrity="sha384-1H217gwSVyLSIfaLxHbE7dRb3v4mYCKbpQvzx0cegeju1MVsGrX5xXxAvs/HgeFs"
   crossorigin="anonymous"></script>`}</CodeBlock>
        <CodeBlock lang="bash">{`openssl dgst -sha384 -binary jquery.min.js | openssl base64 -A`}</CodeBlock>
        <CodeBlock>{`async function integrityOf(text) {
   const digest = await crypto.subtle.digest("SHA-384", new TextEncoder().encode(text));
   return "sha384-" + btoa(String.fromCharCode(...new Uint8Array(digest)));
}

integrityOf("alert(1)").then((value) => console.log(value.length));    // 71`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securitySriThirdParty: ArticleData = {
  id: "sri-third-party",
  title: "Защита сторонних скриптов (SRI)",
  links: [
    readAbout(
      "Subresource Integrity",
      "https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity",
    ),
  ],
  Body,
};
