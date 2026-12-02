import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Что блокируется и кем:</strong> <strong>браузер</strong> блокирует{" "}
          <strong>чтение ответа</strong> скриптом, если сервер не разрешил. Сам запрос часто{" "}
          <strong>доходит до сервера</strong> и обрабатывается, а ответ скрывается. Для запросов с
          preflight основной запрос не уходит, если проверка не пройдена.
        </Text>
        <Text>
          <strong>Правильное решение:</strong> настроить заголовки CORS на сервере.
        </Text>
        <Text>
          <strong>Способы обхода:</strong> <strong>прокси на своём сервере</strong> (запрос идёт на
          тот же источник, а сервер обращается к чужому), <strong>dev-прокси</strong> сборщика
          (Vite, webpack) на время разработки, обратный прокси, объединяющий приложение и API под
          одним доменом, <strong>JSONP</strong> (устаревший и небезопасный, только GET).
        </Text>
        <Text>
          <strong>Только для разработки:</strong> запуск браузера без защиты и расширения, снимающие
          CORS. На продакшене это не работает и небезопасно.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: настройка dev-прокси в Vite
// vite.config.js
export default {
   server: {
      proxy: { "/api": "https://api.example.com" },
   },
};`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiCorsBypass: ArticleData = {
  id: "cors-bypass",
  title: "Обход CORS и что блокируется",
  links: [readAbout("CORS", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS")],
  Body,
};
