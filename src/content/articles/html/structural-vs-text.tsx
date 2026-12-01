import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Структурная семантика</strong> описывает <strong>части страницы</strong>: section,
          article, nav, aside, header, footer.
        </Text>
        <Text>
          <strong>Текстовая семантика</strong> описывает{" "}
          <strong>смысл фрагментов внутри текста</strong>: em, strong, mark, time, code, abbr.
        </Text>
        <Text>
          <strong>div и span не несут смысла.</strong> div используют как обёртку для блоков, span
          для части строки, когда ничего подходящего нет.
        </Text>
        <Text>
          <strong>section это не «div с названием»</strong>: это тематический раздел, обычно с
          заголовком. Для оформления берут div.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<section>
   <h2>Расписание</h2>
   <p>
      Встреча <time datetime="2026-12-01">1 декабря</time>.
      <strong>Не опаздывайте!</strong>
   </p>
</section>

<div class="grid">
   <p>Цена: <span class="price">100</span></p>
</div>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const structuralVsText: ArticleData = {
  id: "structural-vs-text",
  title: "Структурная и текстовая семантика",
  links: [
    readAbout("section", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/section"),
    readAbout(
      "текстовую семантику",
      "https://html.spec.whatwg.org/multipage/text-level-semantics.html",
    ),
  ],
  Body,
};
