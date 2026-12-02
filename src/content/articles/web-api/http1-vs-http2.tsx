import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>HTTP/1.1</strong> текстовый протокол: запросы на одном соединении идут{" "}
          <strong>по очереди</strong>, поэтому браузер открывает{" "}
          <strong>несколько соединений</strong> (обычно около шести на хост).
        </Text>
        <Text>
          <strong>HTTP/2</strong> <strong>бинарный</strong> протокол с{" "}
          <strong>мультиплексированием</strong>: много запросов и ответов одновременно{" "}
          <strong>по одному соединению</strong>. Заголовки <strong>сжимаются</strong> (HPACK).
        </Text>
        <Text>
          <strong>Что изменилось на практике:</strong> приёмы HTTP/1.1 вроде склейки файлов,
          спрайтов и распределения по доменам <strong>теряют смысл</strong>, а мелкие файлы не так
          страшны.
        </Text>
        <Text>
          <strong>Серверный push</strong> в HTTP/2 существует в стандарте, но на практике почти не
          прижился, а Chrome его убрал.
        </Text>
        <Text>
          <strong>Где HTTP/1 хуже, а где лучше:</strong> HTTP/2 быстрее при множестве ресурсов. Но
          он по-прежнему работает на <strong>TCP</strong>: потеря одного пакета задерживает все
          потоки.
        </Text>
        <Text>
          Браузеры используют HTTP/2 <strong>только поверх HTTPS</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`HTTP/1.1:  соединение 1: a.css → b.js
           соединение 2: c.png → d.png          (по очереди)

HTTP/2:    одно соединение: a.css, b.js, c.png, d.png  (параллельно)`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiHttp1VsHttp2: ArticleData = {
  id: "http1-vs-http2",
  title: "HTTP/1.1 и HTTP/2",
  links: [
    readAbout(
      "эволюция HTTP",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP",
    ),
  ],
  Body,
};
