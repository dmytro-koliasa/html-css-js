import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>HTTPS</strong> это <strong>HTTP поверх шифрованного соединения</strong>. Даёт{" "}
          <strong>шифрование</strong> (трафик не прочитать по дороге), <strong>целостность</strong>{" "}
          (не подменить) и <strong>аутентификацию сервера</strong> по сертификату.
        </Text>
        <Text>
          <strong>SSL</strong> (Secure Sockets Layer) и <strong>TLS</strong> (Transport Layer
          Security) это протоколы шифрования соединения. <strong>TLS это наследник SSL.</strong>
        </Text>
        <Text>
          <strong>Отличия:</strong> SSL давно считается <strong>небезопасным и устаревшим</strong>{" "}
          (SSL 3.0 запрещён стандартом). У TLS улучшены шифры и рукопожатие. Актуальные версии TLS
          1.2 и 1.3.
        </Text>
        <Text>
          <strong>Привычное название «SSL-сертификат»</strong> сохранилось по инерции, на деле
          работает TLS.
        </Text>
        <Text>
          <strong>Сертификат</strong> выдаёт доверенный центр сертификации (CA), браузер проверяет
          его при подключении.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`https://example.com
   1. Браузер подключается, сервер присылает сертификат
   2. Браузер проверяет сертификат и договаривается о ключах (TLS)
   3. Дальше HTTP-сообщения идут в зашифрованном виде`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiHttpsSslTls: ArticleData = {
  id: "https-ssl-tls",
  title: "HTTPS, SSL и TLS",
  links: [
    readAbout(
      "TLS",
      "https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security",
    ),
    readAbout("HTTPS", "https://developer.mozilla.org/en-US/docs/Glossary/HTTPS"),
  ],
  Body,
};
