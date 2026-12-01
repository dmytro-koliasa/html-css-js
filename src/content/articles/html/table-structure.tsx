import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Порядок:</strong> caption → colgroup → thead → tbody (один или несколько) или
          сразу tr → tfoot. Все части необязательны.
        </Text>
        <Text>
          <strong>thead</strong> это строки заголовков, <strong>tfoot</strong> итоги. caption, thead
          и tfoot могут быть только по одному.
        </Text>
        <Text>
          Браузер <strong>всегда рисует thead перед телом, а tfoot после</strong>, даже если в коде
          они стоят в другом месте.
        </Text>
        <Text>
          <strong>Примечание:</strong> HTML 4 разрешал писать tfoot до tbody, а сейчас по стандарту
          он должен идти после строк.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<table>
   <caption>Расходы</caption>
   <colgroup>
      <col>
      <col>
   </colgroup>
   <thead>
      <tr><th>Статья</th><th>Сумма</th></tr>
   </thead>
   <tbody>
      <tr><td>Еда</td><td>300</td></tr>
      <tr><td>Транспорт</td><td>100</td></tr>
   </tbody>
   <tfoot>
      <tr><td>Итого</td><td>400</td></tr>
   </tfoot>
</table>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const tableStructure: ArticleData = {
  id: "table-structure",
  title: "Структура таблицы",
  links: [
    readAbout("структуру таблицы", "https://html.spec.whatwg.org/multipage/tables.html"),
    readAbout("отображение таблиц", "https://www.w3.org/TR/CSS2/tables.html"),
  ],
  Body,
};
