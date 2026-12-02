import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Cookie:</strong> хранится и{" "}
          <strong>отправляется на сервер с каждым запросом</strong> к домену. Лимит около{" "}
          <strong>4 КБ на одну cookie</strong>. Срок жизни задаётся (expires, max-age), без него
          живёт до закрытия браузера. Можно закрыть от JavaScript (<strong>HttpOnly</strong>),
          ограничить HTTPS (<strong>Secure</strong>) и межсайтовые запросы (
          <strong>SameSite</strong>).
        </Text>
        <Text>
          <strong>localStorage:</strong> остаётся <strong>навсегда</strong>, пока его не очистят,
          общий для <strong>всех вкладок</strong> одного источника. Около <strong>5 МиБ</strong> на
          источник.
        </Text>
        <Text>
          <strong>sessionStorage:</strong> живёт <strong>до закрытия вкладки</strong>, у каждой
          вкладки свой. Тоже около <strong>5 МиБ</strong>.
        </Text>
        <Text>
          <strong>Что хранить:</strong> оба хранилища принимают <strong>только строки</strong>{" "}
          (объекты через JSON). Cookie для того, что нужно <strong>серверу</strong> (сессия,
          настройки языка). localStorage и sessionStorage для данных, которые нужны{" "}
          <strong>только на клиенте</strong>.
        </Text>
        <Text>
          <strong>Что быстрее:</strong> Web Storage не добавляет вес запросам, а cookie{" "}
          <strong>увеличивает каждый запрос</strong>. Оба API <strong>синхронные</strong> и
          блокируют поток, поэтому для больших данных лучше IndexedDB.
        </Text>
        <Text>
          <strong>Безопасность:</strong> любые данные из JavaScript-доступных хранилищ может
          прочитать XSS-скрипт, поэтому <strong>токены и секреты</strong> там не хранят.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`Set-Cookie: session=abc123; Max-Age=3600; Path=/; Secure; HttpOnly; SameSite=Lax`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiWebStorageCompare: ArticleData = {
  id: "web-storage-compare",
  title: "Cookie, localStorage и sessionStorage",
  links: [
    readAbout("cookie", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"),
    readAbout("Web Storage", "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API"),
    readAbout(
      "лимиты хранилищ",
      "https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria",
    ),
  ],
  Body,
};
