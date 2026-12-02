import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>preload</strong> заставляет браузер <strong>начать скачивать шрифт сразу</strong>,
          не дожидаясь разбора CSS. Это убирает задержку из-за позднего обнаружения.
        </Text>
        <Text>
          <strong>Как:</strong>{" "}
          <strong>link rel="preload" as="font" type="font/woff2" crossorigin</strong> в head.
        </Text>
        <Text>
          <strong>crossorigin обязателен</strong>, даже для шрифта с того же сайта: шрифты
          запрашиваются в режиме CORS. Без атрибута предзагруженный файл{" "}
          <strong>браузер проигнорирует</strong> и скачает шрифт заново.
        </Text>
        <Text>
          <strong>Поддержка:</strong> Chrome 50+, Firefox 85+, Safari 11.1+, Edge 79+; в Opera Mini
          нет. Старые игнорируют неизвестный rel, поэтому ничего не ломается, шрифт просто грузится
          обычным способом.
        </Text>
        <Text>
          <strong>Не злоупотребляйте:</strong> предзагружайте только{" "}
          <strong>один-два самых важных</strong> шрифта.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<link rel="preload" href="/fonts/brand-regular.woff2" as="font" type="font/woff2" crossorigin>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceFontPreload: ArticleData = {
  id: "font-preload",
  title: "Предзагрузка шрифтов",
  links: [
    readAbout(
      "preload",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload",
    ),
    readAbout("поддержка preload", "https://caniuse.com/link-rel-preload"),
  ],
  Body,
};
