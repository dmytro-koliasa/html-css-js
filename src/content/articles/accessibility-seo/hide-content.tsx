import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>display: none</strong> и <strong>visibility: hidden</strong> скрывают элемент{" "}
          <strong>и визуально, и от скринридеров</strong>, и из фокуса. Разница: none убирает место
          на странице, hidden сохраняет.
        </Text>
        <Text>
          <strong>aria-hidden="true"</strong> скрывает элемент{" "}
          <strong>только от вспомогательных технологий</strong>, на экране он остаётся. Нельзя
          ставить на <strong>фокусируемые</strong> элементы.
        </Text>
        <Text>
          <strong>Только для скринридеров:</strong> <strong>«visually hidden»</strong>: элемент
          остаётся в потоке, но сжат и обрезан, поэтому не виден, но доступен.
        </Text>
        <Text>
          <strong>Атрибут hidden</strong> действует как display: none.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.visually-hidden {
   position: absolute;
   width: 1px;
   height: 1px;
   margin: -1px;
   padding: 0;
   overflow: hidden;
   clip-path: inset(50%);
   white-space: nowrap;
   border: 0;
}`}</CodeBlock>
        <CodeBlock lang="html">{`<button>
   <svg aria-hidden="true">...</svg>
   <span class="visually-hidden">Закрыть</span>
</button>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoHideContent: ArticleData = {
  id: "hide-content",
  title: "Способы скрыть контент",
  links: [
    readAbout(
      "aria-hidden",
      "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden",
    ),
    readAbout("скрытие для скринридеров", "https://webaim.org/techniques/css/invisiblecontent/"),
  ],
  Body,
};
