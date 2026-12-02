import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Главное отличие:</strong> в HTTP/1.1 запросы по соединению идут{" "}
          <strong>по очереди</strong> (браузер открывает около шести соединений на хост), в HTTP/2{" "}
          <strong>много запросов одновременно по одному соединению</strong>, а заголовки сжимаются.
        </Text>
        <Text>
          <strong>Что даёт переход:</strong> мелкие файлы больше не так страшны,{" "}
          <strong>не нужны</strong> склейка файлов, спрайты и несколько доменов, меньше накладных
          расходов на соединения.
        </Text>
        <Text>
          <strong>Где HTTP/2 лучше:</strong> страницы с <strong>множеством ресурсов</strong>.{" "}
          <strong>Где HTTP/1.1 может быть лучше:</strong> при{" "}
          <strong>заметной потере пакетов</strong> (HTTP/2 по одному TCP-соединению страдает
          сильнее), на серверах без HTTPS, где HTTP/2 в браузерах недоступен.
        </Text>
        <Text>
          <strong>Подробнее</strong> про протоколы в разделе Web API.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`HTTP/1.1: склеенный app.js (200 КБ) и sprite.png: меньше запросов
HTTP/2:   много мелких модулей и иконок: запросы идут параллельно, кеш точнее`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceHttpPerformance: ArticleData = {
  id: "http-performance",
  title: "HTTP/1.1 и HTTP/2 для производительности",
  links: [
    readAbout(
      "эволюция HTTP",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP",
    ),
  ],
  Body,
};
