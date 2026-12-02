import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Сессия</strong> это <strong>способ запомнить пользователя между запросами</strong>
          , потому что HTTP сам по себе ничего не помнит.
        </Text>
        <Text>
          <strong>Как работает:</strong> после входа сервер создаёт <strong>запись о сессии</strong>{" "}
          (кто вошёл, права, срок), а клиенту отдаёт <strong>случайный идентификатор</strong> в
          cookie. С каждым запросом браузер присылает идентификатор, сервер находит запись.
        </Text>
        <Text>
          <strong>Безопасность:</strong> длинный <strong>непредсказуемый</strong> идентификатор,{" "}
          <strong>HttpOnly, Secure, SameSite</strong>,{" "}
          <strong>новый идентификатор после входа</strong>, срок жизни и выход из системы, удаление
          сессии на сервере.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`POST /login HTTP/1.1
...

HTTP/1.1 200 OK
Set-Cookie: sid=9f8c2b7e...; HttpOnly; Secure; SameSite=Lax

GET /profile HTTP/1.1
Cookie: sid=9f8c2b7e...`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securitySession: ArticleData = {
  id: "session",
  title: "Сессия",
  links: [
    readAbout(
      "сессии и cookie",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies",
    ),
    readAbout(
      "управление сессиями",
      "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
    ),
  ],
  Body,
};
