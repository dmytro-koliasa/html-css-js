import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Способы подключить:</strong> правило <strong>@font-face</strong> со своими файлами
          (самый надёжный), <strong>сервис шрифтов</strong> (Google Fonts через link или @import),{" "}
          <strong>системные шрифты</strong> без загрузки (font-family: system-ui).
        </Text>
        <Text>
          <strong>Начертания (вес и стиль):</strong> для каждого файла пишут{" "}
          <strong>отдельный @font-face с тем же font-family</strong>, но своими{" "}
          <strong>font-weight</strong> и <strong>font-style</strong>. Браузер сам выберет нужный
          файл.
        </Text>
        <Text>
          <strong>Без указания файла:</strong> в <strong>src</strong> можно написать{" "}
          <strong>local("Имя шрифта")</strong>, тогда используется шрифт, установленный у
          пользователя, а скачивание начнётся только если его нет.
        </Text>
        <Text>
          <strong>Переменный шрифт</strong> (variable font) хранит весь диапазон весов в{" "}
          <strong>одном файле</strong>: font-weight: 100 900.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`@font-face {
   font-family: "Open Sans";
   src: local("Open Sans"), url("/fonts/open-sans-regular.woff2") format("woff2");
   font-weight: 400;
   font-style: normal;
   font-display: swap;
}

@font-face {
   font-family: "Open Sans";
   src: url("/fonts/open-sans-bold.woff2") format("woff2");
   font-weight: 700;
}

@font-face {
   font-family: "Inter";
   src: url("/fonts/inter-variable.woff2") format("woff2");
   font-weight: 100 900;      /* один файл, любые веса */
}

body { font-family: "Open Sans", system-ui, sans-serif; }
h1 { font-weight: 700; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceFontEmbedding: ArticleData = {
  id: "font-embedding",
  title: "Подключение шрифтов и начертания",
  links: [
    readAbout("@font-face", "https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face"),
    readAbout(
      "веб-шрифты",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling/Web_fonts",
    ),
  ],
  Body,
};
