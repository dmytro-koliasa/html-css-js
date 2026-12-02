import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>FOUC</strong> (Flash of Unstyled Content) это{" "}
          <strong>кратковременный показ страницы без стилей</strong>: сначала «голый» HTML, затем
          CSS загрузился и вид резко меняется.
        </Text>
        <Text>
          <strong>Причины:</strong> CSS подключён <strong>после содержимого</strong>, загружается
          скриптом, медленный или заблокированный файл стилей.
        </Text>
        <Text>
          <strong>Как избежать:</strong> стили подключать <strong>в head через link</strong>, не
          подгружать основные стили скриптом, встроить <strong>критический CSS</strong> в страницу,
          скрывать контент до готовности стилей, если без этого никак.
        </Text>
        <Text>
          <strong>Не путайте с FOUT:</strong> это про смену шрифта, а не всех стилей.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<head>
   <link rel="stylesheet" href="/style.css">   <!-- до содержимого, браузер ждёт файл -->
   <style>/* критический CSS первого экрана */</style>
</head>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceFouc: ArticleData = {
  id: "fouc",
  title: "FOUC",
  links: [readAbout("FOUC", "https://en.wikipedia.org/wiki/Flash_of_unstyled_content")],
  Body,
};
