import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Таблицы</strong> нужны для <strong>табличных данных</strong>: когда значение
          определяется строкой и столбцом. <strong>Не для вёрстки макета.</strong>
        </Text>
        <Text>
          <strong>Формы</strong> нужны, чтобы <strong>собрать ввод пользователя и отправить</strong>{" "}
          его: вход, поиск, заказ.
        </Text>
        <Text>
          Форма даёт отправку по Enter, встроенную проверку полей и работу без JavaScript.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<table>
   <tr><th>Город</th><th>Температура</th></tr>
   <tr><td>Киев</td><td>-2</td></tr>
</table>

<form action="/search" method="get">
   <input type="search" name="q" required>
   <button>Найти</button>
</form>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const tablesAndForms: ArticleData = {
  id: "tables-and-forms",
  title: "Для чего таблицы и формы",
  links: [
    readAbout("таблицы", "https://html.spec.whatwg.org/multipage/tables.html"),
    readAbout("формы", "https://html.spec.whatwg.org/multipage/forms.html"),
  ],
  Body,
};
