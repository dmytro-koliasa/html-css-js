import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Прогрессивный рендеринг</strong> это{" "}
          <strong>отображение страницы по мере поступления данных</strong>, не дожидаясь, пока
          загрузится весь документ. HTML разбирается потоком, и браузер рисует уже полученные части.
        </Text>
        <Text>
          <strong>Как помогать:</strong> отдавать HTML <strong>частями</strong> (потоковый ответ,{" "}
          <strong>streaming SSR</strong>), ставить <strong>важное содержимое раньше</strong>,
          подключать CSS в head, скрипты через <strong>defer</strong>, использовать{" "}
          <strong>скелетоны</strong> и ленивую загрузку, <strong>прогрессивные JPEG</strong>.
        </Text>
        <Text>
          <strong>Что мешает:</strong> большие блокирующие скрипты и стили, содержимое, которое
          появляется только после выполнения JavaScript.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<html>
<head><link rel="stylesheet" href="/style.css"></head>
<body>
   <header>...</header>
   <main>...</main>        <!-- браузер уже рисует это, пока ниже ещё грузится -->
   <script src="/app.js" defer></script>
</body>
</html>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceProgressiveRendering: ArticleData = {
  id: "progressive-rendering",
  title: "Прогрессивный рендеринг HTML",
  links: [
    readAbout(
      "критический путь рендеринга",
      "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path",
    ),
  ],
  Body,
};
