import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Clickjacking</strong> это атака, при которой{" "}
          <strong>страница жертвы вставляется в невидимый фрейм</strong> поверх приманки, и
          пользователь, думая, что нажимает безобидную кнопку,{" "}
          <strong>нажимает кнопку на вашем сайте</strong>.
        </Text>
        <Text>
          <strong>Другие риски фреймов:</strong> встроенная чужая страница может{" "}
          <strong>перенаправить окно</strong>, перехватывать ввод, а ваш iframe с чужим кодом
          получает возможности страницы.
        </Text>
        <Text>
          <strong>Защита от встраивания:</strong>{" "}
          <strong>Content-Security-Policy: frame-ancestors</strong> (современный способ) или{" "}
          <strong>X-Frame-Options</strong>. Для <strong>iframe чужого содержимого</strong>: атрибут{" "}
          <strong>sandbox</strong>.
        </Text>
        <Text>
          <strong>Другие заголовки безопасности:</strong> <strong>Strict-Transport-Security</strong>{" "}
          (всегда HTTPS), <strong>Content-Security-Policy</strong>,{" "}
          <strong>X-Content-Type-Options: nosniff</strong>, <strong>Referrer-Policy</strong>,{" "}
          <strong>Permissions-Policy</strong>, <strong>Cross-Origin-Opener-Policy</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`Content-Security-Policy: frame-ancestors 'none'
X-Frame-Options: DENY
Strict-Transport-Security: max-age=63072000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin`}</CodeBlock>
        <CodeBlock lang="html">{`<iframe src="https://widget.example" sandbox="allow-scripts" loading="lazy"></iframe>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securityClickjackingIframes: ArticleData = {
  id: "clickjacking-iframes",
  title: "Фреймы, clickjacking и заголовки безопасности",
  links: [
    readAbout(
      "clickjacking",
      "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/Clickjacking",
    ),
    readAbout(
      "заголовки безопасности",
      "https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides",
    ),
  ],
  Body,
};
