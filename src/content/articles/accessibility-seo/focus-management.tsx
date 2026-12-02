import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Фокус</strong> показывает,{" "}
          <strong>какой элемент сейчас получает ввод с клавиатуры</strong>. Переходить между
          элементами можно клавишей Tab.
        </Text>
        <Text>
          <strong>outline: none это плохая практика:</strong> без видимой рамки фокуса пользователи
          клавиатуры <strong>не видят, где находятся</strong>. Заменяйте обводку своей, а не
          убирайте. Используйте <strong>:focus-visible</strong>.
        </Text>
        <Text>
          <strong>tabindex="0"</strong> добавляет элемент <strong>в обычный порядок Tab</strong>.{" "}
          <strong>tabindex="-1"</strong> убирает из порядка Tab, но элементу можно передать фокус из
          JavaScript (<strong>element.focus()</strong>).{" "}
          <strong>Положительные значения не используйте.</strong>
        </Text>
        <Text>
          <strong>autofocus</strong> ставит фокус при загрузке: может дезориентировать, оправдан в
          диалогах и полях поиска.
        </Text>
        <Text>
          <strong>Паттерны:</strong> <strong>skip-ссылка</strong> («Перейти к содержимому»),{" "}
          <strong>ловушка фокуса</strong> в модальном окне, <strong>возврат фокуса</strong> после
          закрытия, <strong>roving tabindex</strong> внутри составных виджетов.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`:focus-visible {
   outline: 2px solid #2c87ce;
   outline-offset: 2px;
}`}</CodeBlock>
        <CodeBlock lang="html">{`<a class="skip" href="#content">Перейти к содержимому</a>
<div id="content" tabindex="-1">...</div>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoFocusManagement: ArticleData = {
  id: "focus-management",
  title: "Фокус и tabindex",
  links: [
    readAbout(
      "tabindex",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/tabindex",
    ),
    readAbout(":focus-visible", "https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible"),
  ],
  Body,
};
