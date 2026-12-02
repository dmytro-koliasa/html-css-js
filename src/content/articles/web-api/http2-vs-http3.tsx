import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>HTTP/3</strong> работает поверх <strong>QUIC</strong>, а QUIC поверх{" "}
          <strong>UDP</strong> (HTTP/2 использует TCP).
        </Text>
        <Text>
          <strong>Главное улучшение:</strong> потоки в QUIC <strong>независимы</strong>, потеря
          пакета задерживает только один поток, а не все (нет блокировки очереди на уровне
          транспорта, как в TCP).
        </Text>
        <Text>
          <strong>Быстрее установка соединения:</strong> шифрование TLS 1.3 встроено, рукопожатие
          короче. <strong>Сохранение соединения</strong> при смене сети (например, Wi-Fi на
          мобильную связь).
        </Text>
        <Text>
          <strong>Заголовки</strong> сжимаются другим алгоритмом (QPACK).
        </Text>
        <Text>
          <strong>Как браузер узнаёт о HTTP/3:</strong> сервер сообщает об этом заголовком{" "}
          <strong>Alt-Svc</strong>.
        </Text>
        <Text>
          <strong>Минус:</strong> часть сетей блокирует или замедляет UDP, поэтому браузер умеет
          откатываться на HTTP/2.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="http">{`HTTP/2 200
alt-svc: h3=":443"; ma=86400`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiHttp2VsHttp3: ArticleData = {
  id: "http2-vs-http3",
  title: "HTTP/2 и HTTP/3",
  links: [
    readAbout(
      "эволюция HTTP",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP",
    ),
  ],
  Body,
};
