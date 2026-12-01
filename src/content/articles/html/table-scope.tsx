import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Атрибут <strong>scope</strong> у <strong>th</strong> говорит,{" "}
          <strong>к каким ячейкам относится заголовок</strong>. Это важно для скринридеров.
        </Text>
        <Text>
          <strong>col</strong>: к столбцу. <strong>row</strong>: к строке. <strong>colgroup</strong>{" "}
          и <strong>rowgroup</strong>: к группе столбцов или строк.
        </Text>
        <Text>Без атрибута область определяется автоматически.</Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<table>
   <tr>
      <th scope="col">Имя</th>
      <th scope="col">Баллы</th>
   </tr>
   <tr>
      <th scope="row">Аня</th>
      <td>95</td>
   </tr>
</table>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const tableScope: ArticleData = {
  id: "table-scope",
  title: "scope в таблицах",
  links: [readAbout("scope", "https://html.spec.whatwg.org/multipage/tables.html")],
  Body,
};
