import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Семантика</strong> это выбор элементов <strong>по смыслу содержимого</strong>, а
          не по внешнему виду. Вид задаётся в CSS.
        </Text>
        <Text>
          <strong>Доступность:</strong> скринридер понимает, где заголовок, список или кнопка, и
          позволяет быстро перемещаться по странице.
        </Text>
        <Text>
          <strong>Поведение бесплатно:</strong> button получает фокус и нажимается с клавиатуры, а у
          div это пришлось бы писать самому.
        </Text>
        <Text>
          Также семантика помогает <strong>поисковикам</strong> разбирать страницу и делает код
          понятнее разработчикам.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- плохо: смысл виден только по классам -->
<div class="title">Новости</div>
<div class="button" onclick="load()">Ещё</div>

<!-- хорошо -->
<h2>Новости</h2>
<button type="button" onclick="load()">Ещё</button>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const htmlSemantics: ArticleData = {
  id: "html-semantics",
  title: "Семантика HTML",
  links: [readAbout("семантику", "https://developer.mozilla.org/ru/docs/Glossary/Semantics")],
  Body,
};
