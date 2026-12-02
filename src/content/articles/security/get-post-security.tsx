import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>GET</strong> передаёт параметры <strong>в адресе</strong>. Адрес попадает в{" "}
          <strong>историю браузера, журналы серверов и прокси, заголовок Referer</strong>, его можно
          отправить кому-то. Поэтому{" "}
          <strong>в GET нельзя передавать пароли, токены и личные данные</strong>.
        </Text>
        <Text>
          <strong>POST</strong> передаёт данные <strong>в теле запроса</strong>, они не видны в
          адресе и истории.
        </Text>
        <Text>
          <strong>POST не шифрует данные:</strong> защищает только <strong>HTTPS</strong>. Тело
          можно перехватить так же, как и адрес.
        </Text>
        <Text>
          <strong>Побочные эффекты:</strong> GET должен быть <strong>безопасным</strong> (не менять
          данные), иначе он уязвим к <strong>CSRF</strong>, а ссылки на изменяющие запросы могут
          сработать от роботов и предзагрузки.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`плохо:  GET /login?user=anna&password=12345
хорошо: POST /login
        Content-Type: application/x-www-form-urlencoded

        user=anna&password=12345`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securityGetPostSecurity: ArticleData = {
  id: "get-post-security",
  title: "GET и POST с точки зрения безопасности",
  links: [
    readAbout("методы HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods"),
  ],
  Body,
};
