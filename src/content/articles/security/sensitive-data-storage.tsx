import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>localStorage и sessionStorage</strong> доступны{" "}
          <strong>любому скрипту страницы</strong>, поэтому <strong>XSS их прочитает</strong>. Не
          храните в них <strong>токены, пароли и персональные данные</strong>. Там уместны настройки
          и неважные данные.
        </Text>
        <Text>
          <strong>Cookie</strong> можно сделать <strong>безопасными</strong>:{" "}
          <strong>HttpOnly</strong> (недоступны JavaScript), <strong>Secure</strong> (только по
          HTTPS), <strong>SameSite</strong> (защита от CSRF), небольшой срок жизни. Поэтому для{" "}
          <strong>идентификатора сессии</strong> cookie с этими флагами надёжнее.
        </Text>
        <Text>
          <strong>Главное правило:</strong> секреты хранить <strong>на сервере</strong>, а клиенту
          выдавать только <strong>временный идентификатор или токен</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Lax; Max-Age=3600; Path=/`}</CodeBlock>
        <CodeBlock>{`// skip: так хранить нельзя
localStorage.setItem("password", "12345");
localStorage.setItem("authToken", token);`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securitySensitiveDataStorage: ArticleData = {
  id: "sensitive-data-storage",
  title: "Где хранить чувствительные данные",
  links: [
    readAbout(
      "безопасность хранилищ",
      "https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html#local-storage",
    ),
  ],
  Body,
};
