import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>JWT (JSON Web Token)</strong> это <strong>компактный токен</strong>. Обычный{" "}
          <strong>подписанный</strong> токен (JWS) состоит из{" "}
          <strong>трёх частей через точку</strong>: <strong>заголовок</strong> (алгоритм),{" "}
          <strong>полезная нагрузка (claims)</strong>: кто и до какого срока,{" "}
          <strong>подпись</strong>. Первые две части это <strong>JSON в Base64url</strong>, то есть{" "}
          <strong>не шифрование</strong>: прочитать их может каждый. Существует и{" "}
          <strong>зашифрованный вариант</strong> (JWE) из пяти частей.
        </Text>
        <Text>
          <strong>Проблемы:</strong> <strong>нельзя хранить секреты в нагрузке</strong>; если
          подпись не проверять строго, возможна <strong>подмена алгоритма (alg: none)</strong>;
          слабый секрет подбирают; <strong>украденный токен</strong> действует до конца срока,{" "}
          <strong>отозвать его трудно</strong>; хранение в <strong>localStorage</strong> уязвимо для
          XSS; не проверяют <strong>exp</strong>, <strong>aud</strong>, <strong>iss</strong>.
        </Text>
        <Text>
          <strong>Рекомендации:</strong> короткий срок жизни токена,{" "}
          <strong>проверка алгоритма и подписи на сервере</strong>, хранение в{" "}
          <strong>HttpOnly-cookie</strong>, обновляющий токен, сильные ключи.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const b64 = (obj) => btoa(JSON.stringify(obj)).replace(/=/g, "").replace(/\\+/g, "-").replace(/\\//g, "_");

const token = b64({ alg: "HS256", typ: "JWT" }) + "." + b64({ sub: "42", name: "Anna" }) + ".signature";
const [header, payload] = token.split(".");

console.log(JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/"))).name);     // Anna
console.log(token.split(".").length);                                                  // 3`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securityJwt: ArticleData = {
  id: "jwt",
  title: "JWT",
  links: [
    readAbout("JWT", "https://datatracker.ietf.org/doc/html/rfc7519"),
    readAbout("рекомендации по JWT", "https://datatracker.ietf.org/doc/html/rfc8725"),
  ],
  Body,
};
