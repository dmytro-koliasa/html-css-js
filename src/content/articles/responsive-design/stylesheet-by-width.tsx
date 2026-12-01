import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Атрибут <strong>media</strong> у <strong>link</strong> принимает{" "}
          <strong>медиа-запрос</strong>: файл применяется только при его выполнении.
        </Text>
        <Text>
          <strong>Загрузка:</strong> файлы, не подходящие под условие, обычно всё равно{" "}
          <strong>скачиваются</strong> (с низким приоритетом), но{" "}
          <strong>не блокируют отображение</strong> страницы.
        </Text>
        <Text>
          <strong>Альтернатива:</strong> @import с условием, но он{" "}
          <strong>замедляет загрузку</strong>, поэтому лучше несколько link.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<link rel="stylesheet" href="base.css">
<link rel="stylesheet" href="wide.css" media="(min-width: 1024px)">
<link rel="stylesheet" href="hires.css" media="(min-resolution: 2dppx)">`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignStylesheetByWidth: ArticleData = {
  id: "stylesheet-by-width",
  title: "Файл стилей для определённой ширины",
  links: [
    readAbout(
      "атрибут media у link",
      "https://developer.mozilla.org/ru/docs/Web/HTML/Element/link",
    ),
  ],
  Body,
};
