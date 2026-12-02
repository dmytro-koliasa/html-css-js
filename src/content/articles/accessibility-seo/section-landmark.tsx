import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>section</strong> соответствует роли <strong>region</strong>, но{" "}
          <strong>только если у него есть доступное название</strong> (aria-label или
          aria-labelledby). Без названия это обычный контейнер, который не становится ориентиром.
        </Text>
        <Text>
          Через роли это записывается так: <strong>role="region"</strong> вместе с названием.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<section aria-labelledby="news-title">
   <h2 id="news-title">Новости</h2>
</section>

<div role="region" aria-labelledby="news-title">...</div>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoSectionLandmark: ArticleData = {
  id: "section-landmark",
  title: "section и ориентиры",
  links: [
    readAbout(
      "section",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section",
    ),
  ],
  Body,
};
