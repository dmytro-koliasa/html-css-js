import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Graceful degradation</strong> (плавная деградация): сначала делают{" "}
          <strong>полную версию для современных браузеров</strong>, а потом обеспечивают, чтобы в
          старых она <strong>не ломалась</strong> и работала в урезанном виде.
        </Text>
        <Text>
          <strong>Progressive enhancement</strong> (прогрессивное улучшение): сначала делают{" "}
          <strong>базовую рабочую версию</strong> на чистом HTML, а затем <strong>слоями</strong>{" "}
          добавляют CSS и JavaScript для тех, кто их поддерживает.
        </Text>
        <Text>
          <strong>Практический смысл:</strong> сайт остаётся доступным при отключённом JavaScript,
          на слабых устройствах и в старых браузерах.
        </Text>
        <Text>
          <strong>Сейчас</strong> чаще выбирают progressive enhancement: основа гарантированно
          работает у всех.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- progressive enhancement: форма работает без JavaScript -->
<form action="/search" method="get">
   <input type="search" name="q" required>
   <button>Найти</button>
</form>
<script>
   // улучшение: подсказки без перезагрузки
   document.querySelector('form').addEventListener('submit', async (event) => {
      event.preventDefault();
      // ...запрос через fetch
   });
</script>`}</CodeBlock>
        <CodeBlock lang="css">{`/* graceful degradation: запасной вариант для браузеров без grid */
.gallery {
   display: flex;
   flex-wrap: wrap;
}

@supports (display: grid) {
   .gallery {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
   }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignDegradationVsEnhancement: ArticleData = {
  id: "degradation-vs-enhancement",
  title: "Graceful degradation и progressive enhancement",
  links: [
    readAbout(
      "progressive enhancement",
      "https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement",
    ),
    readAbout(
      "graceful degradation",
      "https://developer.mozilla.org/en-US/docs/Glossary/Graceful_degradation",
    ),
  ],
  Body,
};
