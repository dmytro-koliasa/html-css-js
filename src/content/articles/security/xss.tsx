import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>XSS (Cross-Site Scripting)</strong> это атака, при которой злоумышленник{" "}
          <strong>внедряет свой скрипт на страницу сайта</strong>, и он выполняется в браузере
          жертвы <strong>с правами этого сайта</strong>: может украсть данные, действовать от имени
          пользователя.
        </Text>
        <Text>
          <strong>Виды:</strong> <strong>хранимый</strong> (скрипт сохранён на сервере, например в
          комментарии), <strong>отражённый</strong> (приходит в ссылке и сразу выводится),{" "}
          <strong>DOM-based</strong> (на стороне клиента из-за небезопасной работы со страницей).
        </Text>
        <Text>
          <strong>Защищает ли SOP:</strong> <strong>нет.</strong> Внедрённый скрипт выполняется{" "}
          <strong>на вашем сайте, то есть в том же источнике</strong>, и политика не считает его
          чужим.
        </Text>
        <Text>
          <strong>Защита:</strong> <strong>экранировать вывод</strong>, использовать{" "}
          <strong>textContent</strong> вместо innerHTML, очищать HTML библиотекой (
          <strong>DOMPurify</strong>), строгий <strong>CSP</strong>, <strong>HttpOnly</strong> для
          cookie.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<div id="out"></div>`}</CodeBlock>
        <CodeBlock>{`const out = document.getElementById("out");
const evil = '<img src=x onerror="alert(1)">';

out.textContent = evil;                  // безопасно: текст
console.log(out.innerHTML);              // &lt;img src=x onerror="alert(1)"&gt;

// опасно: out.innerHTML = evil;         // выполнится onerror`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securityXss: ArticleData = {
  id: "xss",
  title: "XSS",
  links: [
    readAbout("XSS", "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS"),
    readAbout(
      "памятка OWASP",
      "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
    ),
  ],
  Body,
};
