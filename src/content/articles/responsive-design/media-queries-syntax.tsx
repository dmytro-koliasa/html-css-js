import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Тип носителя:</strong> all, print, screen. Остальные (tv, handheld, projection и
          другие) <strong>устарели</strong>.
        </Text>
        <Text>
          <strong>Условия</strong> пишутся в скобках: (min-width: 600px), (orientation: landscape),
          (prefers-color-scheme: dark), (hover: hover).
        </Text>
        <Text>
          <strong>and:</strong> все условия должны выполниться. <strong>or:</strong> любое.{" "}
          <strong>not:</strong> отрицание всего запроса. <strong>Запятая:</strong> список запросов,
          достаточно одного.
        </Text>
        <Text>
          <strong>only</strong> прятал запрос от очень старых браузеров.
        </Text>
        <Text>
          <strong>Диапазонный синтаксис:</strong> вместо min-width и max-width можно писать
          сравнения: (width &gt;= 600px) и (400px &lt;= width &lt;= 800px).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`@media screen and (min-width: 600px) and (max-width: 900px) { }

@media (orientation: portrait), (max-width: 400px) { }   /* или */

@media not print { }

@media (width >= 600px) { }

@media (400px <= width <= 800px) { }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignMediaQueriesSyntax: ArticleData = {
  id: "media-queries-syntax",
  title: "Синтаксис media queries",
  links: [
    readAbout(
      "медиазапросы",
      "https://developer.mozilla.org/ru/docs/Web/CSS/CSS_media_queries/Using_media_queries",
    ),
    readAbout("Media Queries Level 4", "https://www.w3.org/TR/mediaqueries-4/"),
  ],
  Body,
};
