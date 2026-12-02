import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Origin (источник)</strong> это <strong>протокол + хост + порт</strong>. Два адреса
          с одинаковыми значениями это один источник.
        </Text>
        <Text>
          <strong>Same-Origin Policy (SOP)</strong> ограничивает, как документ или скрипт{" "}
          <strong>из одного источника</strong> взаимодействует с ресурсами <strong>другого</strong>.
        </Text>
        <Text>
          <strong>С точки зрения JavaScript:</strong> скрипт не может <strong>читать ответы</strong>{" "}
          fetch и XHR на другой источник, получать доступ к <strong>DOM чужого iframe</strong>,
          читать чужой localStorage и cookie.
        </Text>
        <Text>
          <strong>Разрешено:</strong> <strong>встраивать</strong> чужие ресурсы (img, script, link,
          iframe), отправлять запросы, но <strong>не читать ответ</strong>.
        </Text>
        <Text>
          <strong>Зачем:</strong> чтобы вредоносная страница не читала данные, например, из вашего
          открытого банка.
        </Text>
        <Text>
          Ослабить ограничение можно <strong>CORS</strong>, postMessage и document.domain
          (устарело).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const page = new URL("https://shop.example.com/cart");

console.log(page.origin);                                                     // https://shop.example.com
console.log(page.origin === new URL("https://shop.example.com/pay").origin);  // true
console.log(page.origin === new URL("http://shop.example.com").origin);       // false
console.log(page.origin === new URL("https://shop.example.com:8443").origin); // false
console.log(page.origin === new URL("https://api.example.com").origin);       // false`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiSameOriginPolicy: ArticleData = {
  id: "same-origin-policy",
  title: "Политика одного источника",
  links: [
    readAbout(
      "Same-origin policy",
      "https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy",
    ),
  ],
  Body,
};
