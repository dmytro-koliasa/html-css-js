import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Media Query</strong> это <strong>условие</strong>, при выполнении которого
          применяются стили. Основа адаптивной вёрстки.
        </Text>
        <Text>
          <strong>Зависят от:</strong> ширины и высоты окна, ориентации, плотности пикселей,
          предпочтений пользователя (тёмная тема, уменьшение анимации), типа носителя.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.menu {
   display: none;
}

@media (min-width: 768px) {
   .menu {
      display: block;
   }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignMediaQueries: ArticleData = {
  id: "media-queries",
  title: "Media Queries",
  links: [
    readAbout(
      "медиазапросы",
      "https://developer.mozilla.org/ru/docs/Web/CSS/CSS_media_queries/Using_media_queries",
    ),
  ],
  Body,
};
