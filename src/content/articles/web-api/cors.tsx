import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>CORS</strong> (Cross-Origin Resource Sharing, совместное использование ресурсов
          между источниками) это механизм, с помощью которого <strong>сервер разрешает</strong>{" "}
          странице с другого источника <strong>читать его ответы</strong>. Решает проблему
          ограничения SOP.
        </Text>
        <Text>
          <strong>Как работает:</strong> браузер добавляет заголовок <strong>Origin</strong>, а
          сервер отвечает <strong>Access-Control-Allow-Origin</strong>. Если значение подходит,
          скрипт получает ответ.
        </Text>
        <Text>
          <strong>Простые запросы</strong> (GET, HEAD, POST с обычными заголовками) идут сразу.
          Остальные (PUT, DELETE, свои заголовки, JSON в Content-Type) предваряются{" "}
          <strong>preflight-запросом OPTIONS</strong>.
        </Text>
        <Text>
          <strong>С cookie</strong> нужен <strong>Access-Control-Allow-Credentials: true</strong> и{" "}
          <strong>конкретный Origin</strong> вместо *.
        </Text>
        <Text>
          <strong>Когда сталкивается разработчик:</strong> фронтенд на localhost:3000 обращается к
          API на другом адресе, запросы к чужому API, CDN со шрифтами и картинками для canvas.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`GET /data HTTP/1.1
Host: api.example.com
Origin: https://app.example.com`}</CodeBlock>
        <CodeBlock lang="http">{`HTTP/1.1 200 OK
Access-Control-Allow-Origin: https://app.example.com
Vary: Origin`}</CodeBlock>
        <CodeBlock lang="http">{`OPTIONS /items/1 HTTP/1.1
Origin: https://app.example.com
Access-Control-Request-Method: DELETE`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiCors: ArticleData = {
  id: "cors",
  title: "CORS",
  links: [readAbout("CORS", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS")],
  Body,
};
