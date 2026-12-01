import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Независимый блок</strong> можно <strong>поставить в любое место</strong> страницы
          или перенести в другой проект, и он не сломается.
        </Text>
        <Text>
          Его стили <strong>не зависят от тегов, id и окружающих блоков</strong>, а селекторы это в
          основном один класс.
        </Text>
        <Text>
          Блок <strong>не задаёт себе внешнюю геометрию</strong> (margin, position). Расположение
          задают через родителя, например миксом с элементом.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* зависимый: работает только в .sidebar */
.sidebar div.button { margin-top: 10px; }

/* независимый */
.button { padding: 8px 16px; }
.sidebar__button { margin-top: 10px; }`}</CodeBlock>
        <CodeBlock lang="html">{`<!-- микс: блок button и элемент sidebar__button -->
<button class="button sidebar__button">ОК</button>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssBemIndependentBlock: ArticleData = {
  id: "bem-independent-block",
  title: "БЭМ: независимый блок",
  links: [
    readAbout("блок", "https://ru.bem.info/methodology/block-modification/"),
    readAbout("CSS в БЭМ", "https://ru.bem.info/methodology/css/"),
  ],
  Body,
};
