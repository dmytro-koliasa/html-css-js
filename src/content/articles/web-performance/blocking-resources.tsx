import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Блокирующие отрисовку:</strong> <strong>CSS</strong> из head (браузер ждёт стили,
          чтобы не показывать неоформленную страницу). Стили с неподходящим <strong>media</strong>{" "}
          не блокируют.
        </Text>
        <Text>
          <strong>Блокирующие разбор:</strong> обычные <strong>скрипты</strong>. Они останавливают
          построение DOM.
        </Text>
        <Text>
          <strong>Неблокирующие:</strong> скрипты с <strong>async</strong> и <strong>defer</strong>,
          картинки (страница отображается, пока они грузятся), <strong>prefetch</strong>.{" "}
          <strong>Шрифты</strong> не блокируют отрисовку страницы, но от них зависит вид текста.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<link rel="stylesheet" href="style.css">                              <!-- блокирует отрисовку -->
<link rel="stylesheet" href="print.css" media="print">                <!-- не блокирует -->
<script src="a.js"></script>                                          <!-- блокирует разбор -->
<script src="b.js" defer></script>                                    <!-- не блокирует -->
<script src="c.js" async></script>                                    <!-- не блокирует -->`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceBlockingResources: ArticleData = {
  id: "blocking-resources",
  title: "Блокирующие и неблокирующие ресурсы",
  links: [
    readAbout(
      "критический путь",
      "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path",
    ),
  ],
  Body,
};
