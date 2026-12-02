import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>GET</strong> получить ресурс. <strong>HEAD</strong> то же без тела (только
          заголовки). <strong>POST</strong> отправить данные, создать ресурс или выполнить действие.{" "}
          <strong>PUT</strong> <strong>полностью заменить</strong> ресурс. <strong>PATCH</strong>{" "}
          <strong>частично изменить</strong>. <strong>DELETE</strong> удалить.
        </Text>
        <Text>
          <strong>OPTIONS</strong> узнать, какие методы поддерживаются (используется в CORS
          preflight). <strong>CONNECT</strong> установить туннель (для прокси).{" "}
          <strong>TRACE</strong> вернуть запрос для диагностики (обычно отключён).
        </Text>
        <Text>
          <strong>Безопасные</strong> (не меняют состояние сервера): GET, HEAD, OPTIONS, TRACE.{" "}
          <strong>Идемпотентные</strong> (повтор даёт тот же результат): они же, а также PUT и
          DELETE. <strong>POST и PATCH</strong> не идемпотентны.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`GET /users/1 HTTP/1.1
PUT /users/1 HTTP/1.1        (полная замена)
PATCH /users/1 HTTP/1.1      (изменение части полей)
DELETE /users/1 HTTP/1.1
POST /users HTTP/1.1         (создание)`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiHttpMethods: ArticleData = {
  id: "http-methods",
  title: "Методы HTTP",
  links: [
    readAbout("методы HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods"),
  ],
  Body,
};
