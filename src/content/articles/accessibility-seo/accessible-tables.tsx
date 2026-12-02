import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Простая таблица:</strong> <strong>один уровень заголовков</strong> в первой строке
          или столбце. Достаточно th и атрибута <strong>scope</strong>.
        </Text>
        <Text>
          <strong>Сложная таблица:</strong> несколько уровней заголовков, объединённые ячейки. Для
          неё нужны <strong>colgroup и rowgroup в scope</strong>, либо <strong>headers</strong> у
          ячеек со ссылками на <strong>id заголовков</strong>. Лучше разбить сложную таблицу на
          несколько простых.
        </Text>
        <Text>
          <strong>scope</strong> (область действия заголовка): <strong>col</strong> (столбец),{" "}
          <strong>row</strong> (строка), <strong>colgroup</strong> и <strong>rowgroup</strong>{" "}
          (группы). Новая область нужна, когда заголовок относится к группе столбцов или строк, а не
          к одной ячейке.
        </Text>
        <Text>
          <strong>caption</strong> даёт таблице название. Для вёрстки макета таблицы не используют.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<table>
   <caption>Продажи по кварталам</caption>
   <thead>
      <tr><td></td><th scope="col">2025</th><th scope="col">2026</th></tr>
   </thead>
   <tbody>
      <tr><th scope="row">Киев</th><td>10</td><td>12</td></tr>
   </tbody>
</table>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoAccessibleTables: ArticleData = {
  id: "accessible-tables",
  title: "Доступные таблицы",
  links: [readAbout("таблицы", "https://www.w3.org/WAI/tutorials/tables/")],
  Body,
};
