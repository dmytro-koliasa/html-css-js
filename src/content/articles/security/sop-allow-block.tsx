import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Для чего придумана SOP:</strong> чтобы{" "}
          <strong>скрипт с одного сайта не мог читать данные другого</strong>, например письма из
          вашей открытой почты. Само определение источника описано в статье «Политика одного
          источника» раздела Web API.
        </Text>
        <Text>
          <strong>Как разрешить доступ:</strong> <strong>CORS</strong> (сервер присылает
          Access-Control-Allow-Origin), <strong>postMessage</strong> для общения между окнами и
          фреймами, прокси на своём сервере. Устаревшие способы: JSONP и document.domain.
        </Text>
        <Text>
          <strong>Как запретить:</strong> не отправлять CORS-заголовки;{" "}
          <strong>Cross-Origin-Resource-Policy</strong> (кто может подключать ресурс);{" "}
          <strong>Cross-Origin-Opener-Policy</strong> (отрезает связь между окнами);{" "}
          <strong>X-Frame-Options</strong> и{" "}
          <strong>Content-Security-Policy: frame-ancestors</strong> (кто может вставлять страницу во
          фрейм); cookie с <strong>SameSite</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`Access-Control-Allow-Origin: https://app.example.com
Cross-Origin-Resource-Policy: same-origin
Cross-Origin-Opener-Policy: same-origin
Content-Security-Policy: frame-ancestors 'self'`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securitySopAllowBlock: ArticleData = {
  id: "sop-allow-block",
  title: "SOP: как разрешить и запретить доступ между источниками",
  links: [
    readAbout(
      "Same-origin policy",
      "https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy",
    ),
  ],
  Body,
};
