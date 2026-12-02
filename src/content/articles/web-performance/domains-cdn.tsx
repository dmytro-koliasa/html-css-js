import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Раньше выгодно было раздавать ресурсы с нескольких доменов:</strong> в HTTP/1.1
          браузер открывает ограниченное число соединений <strong>на один хост</strong>, и несколько
          доменов давали больше параллельных загрузок. Домен без cookie также уменьшал размер
          запросов.
        </Text>
        <Text>
          <strong>Сейчас это вредно:</strong> при HTTP/2 лишние домены означают{" "}
          <strong>лишние DNS-запросы и рукопожатия</strong> и теряют мультиплексирование.
        </Text>
        <Text>
          <strong>CDN</strong> (Content Delivery Network) это{" "}
          <strong>сеть серверов в разных странах</strong>, которая отдаёт файлы{" "}
          <strong>с ближайшего к пользователю сервера</strong>. <strong>Плюсы:</strong> меньше
          задержка, кеш ближе к пользователю, разгрузка вашего сервера, защита от перегрузок, часто
          HTTP/2 и Brotli из коробки.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- ближайший сервер CDN отдаёт статику -->
<script src="https://cdn.example.com/app.3f2a9c.js" defer></script>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceDomainsCdn: ArticleData = {
  id: "domains-cdn",
  title: "Несколько доменов и CDN",
  links: [readAbout("CDN", "https://developer.mozilla.org/en-US/docs/Glossary/CDN")],
  Body,
};
