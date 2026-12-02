import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>CSRF (Cross-Site Request Forgery)</strong> это атака, при которой{" "}
          <strong>чужой сайт заставляет браузер пользователя отправить запрос на ваш сайт</strong>,
          пока пользователь авторизован: браузер сам прикладывает cookie.
        </Text>
        <Text>
          <strong>Пример:</strong> страница злоумышленника содержит скрытую форму, которая
          отправляет перевод денег на банковский сайт.
        </Text>
        <Text>
          <strong>Защита:</strong> <strong>CSRF-токен</strong> в форме или заголовке, который
          проверяет сервер, <strong>cookie с SameSite=Lax или Strict</strong>, проверка заголовков{" "}
          <strong>Origin и Referer</strong> или <strong>Fetch metadata</strong> (Sec-Fetch-Site),{" "}
          <strong>не менять данные запросами GET</strong>, подтверждение важных действий.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- на сайте злоумышленника -->
<form action="https://bank.example/transfer" method="POST" id="f">
   <input type="hidden" name="to" value="attacker">
   <input type="hidden" name="amount" value="1000">
</form>
<script>document.getElementById("f").submit();</script>`}</CodeBlock>
        <CodeBlock lang="http">{`Set-Cookie: session=abc; HttpOnly; Secure; SameSite=Lax`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securityCsrf: ArticleData = {
  id: "csrf",
  title: "CSRF",
  links: [readAbout("CSRF", "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF")],
  Body,
};
