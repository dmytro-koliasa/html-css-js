import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Mobile-first:</strong> проект начинают с <strong>мобильной версии</strong>, а для
          больших экранов добавляют правила (min-width).
        </Text>
        <Text>
          <strong>Desktop-first:</strong> начинают с <strong>десктопной</strong>, а для меньших
          экранов переопределяют (max-width).
        </Text>
        <Text>
          <strong>Mobile-first лучше:</strong> для большинства новых сайтов и приложений, когда
          много мобильной аудитории. Базовые стили простые, мобильным устройствам не приходится
          отменять сложные правила, код получается короче.
        </Text>
        <Text>
          <strong>Desktop-first лучше:</strong> для сложных рабочих интерфейсов (панели, редакторы,
          таблицы), которыми пользуются в основном на компьютере, и при переделке готового
          десктопного сайта.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* mobile-first: большой экран добавляет колонки */
.list { display: block; }

@media (min-width: 768px) {
   .list { display: grid; grid-template-columns: 1fr 1fr; }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignMobileFirstVsDesktopFirst: ArticleData = {
  id: "mobile-first-vs-desktop-first",
  title: "Mobile-first и desktop-first",
  links: [
    readAbout("Mobile-first", "https://developer.mozilla.org/en-US/docs/Glossary/Mobile_First"),
  ],
  Body,
};
