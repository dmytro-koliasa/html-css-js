import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>display: flow-root</strong> на родителе: современный и самый простой способ, без
          побочных эффектов.
        </Text>
        <Text>
          <strong>Clearfix</strong> с псевдоэлементом ::after и clear: both: для поддержки старых
          браузеров.
        </Text>
        <Text>
          <strong>overflow: hidden или auto</strong> на родителе тоже работает, но может обрезать
          содержимое или добавить прокрутку.
        </Text>
        <Text>
          <strong>clear: both</strong> на следующем элементе подходит, когда нужно просто начать его
          ниже float.
        </Text>
        <Text>Пустой div с clear работает, но засоряет разметку.</Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.parent {
   display: flow-root;
}

.clearfix::after {
   content: "";
   display: block;
   clear: both;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssClearfix: ArticleData = {
  id: "css-clearfix",
  title: "Очистка float",
  links: [
    readAbout("clear", "https://developer.mozilla.org/ru/docs/Web/CSS/clear"),
    readAbout("display: flow-root", "https://developer.mozilla.org/ru/docs/Web/CSS/display"),
  ],
  Body,
};
