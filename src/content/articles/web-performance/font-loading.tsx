import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Шрифт не загружается сразу</strong>: браузер скачивает файл, только когда он{" "}
          <strong>действительно нужен</strong>: после разбора CSS, построения дерева и обнаружения
          текста, который использует этот шрифт.
        </Text>
        <Text>
          <strong>Поэтому</strong> запрос шрифта начинается <strong>поздно</strong>, а пока файл
          идёт, текст либо <strong>скрыт</strong>, либо показан запасным шрифтом (это зависит от
          font-display).
        </Text>
        <Text>
          <strong>Загрузка асинхронная:</strong> страница не блокируется, но{" "}
          <strong>отрисовка текста</strong> может задерживаться. Файлы, которые не используются на
          странице, не скачиваются. Диапазоны символов (unicode-range) позволяют скачивать только
          нужные части.
        </Text>
        <Text>
          <strong>Ускорить:</strong> <strong>rel="preload"</strong> сообщает браузеру о шрифте
          заранее, а <strong>font-display</strong> управляет показом текста.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`@font-face {
   font-family: "Brand";
   src: url("/fonts/brand-latin.woff2") format("woff2");
   unicode-range: U+0000-00FF;      /* латиница */
}

@font-face {
   font-family: "Brand";
   src: url("/fonts/brand-cyrillic.woff2") format("woff2");
   unicode-range: U+0400-04FF;      /* скачается, только если на странице есть кириллица */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceFontLoading: ArticleData = {
  id: "font-loading",
  title: "Когда и как загружаются шрифты",
  links: [readAbout("загрузка шрифтов", "https://web.dev/articles/optimize-webfont-loading")],
  Body,
};
