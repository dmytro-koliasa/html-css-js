import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>col</strong> описывает столбец, <strong>colgroup</strong> группу столбцов. Атрибут{" "}
          <strong>span</strong> объединяет несколько столбцов (от 1 до 1000).
        </Text>
        <Text>
          К столбцам применяются{" "}
          <strong>только четыре свойства CSS: border, background, width, visibility</strong>.
        </Text>
        <Text>
          border работает при border-collapse: collapse; background виден, только если у ячеек и
          строк прозрачный фон.
        </Text>
        <Text>
          <strong>Примечание:</strong> color, text-align и padding на col не действуют: ячейки не
          являются его потомками.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<table>
   <colgroup>
      <col style="width: 200px">
      <col span="2" style="background: #eef">
   </colgroup>
   <tr><td>Товар</td><td>Цена</td><td>Кол-во</td></tr>
</table>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const tableCol: ArticleData = {
  id: "table-col",
  title: "col и colgroup",
  links: [
    readAbout("col", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/col"),
    readAbout("стили столбцов", "https://www.w3.org/TR/CSS2/tables.html"),
  ],
  Body,
};
