import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Нет.</strong> Внутри p разрешено только <strong>фразовое содержимое</strong>{" "}
          (текст и строчные по смыслу элементы).
        </Text>
        <Text>
          Встретив div, парсер <strong>сам закрывает абзац</strong>. То же произойдёт со списками,
          таблицами, заголовками и другим p.
        </Text>
        <Text>
          <strong>Примечание:</strong> через JavaScript такую вложенность создать можно, но документ
          всё равно будет невалидным.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- написано -->
<p>Начало <div>блок</div> конец</p>

<!-- получится в DOM -->
<p>Начало </p>
<div>блок</div>
 конец
<p></p>`}</CodeBlock>
        <CodeBlock>{`const p = document.createElement('p');
p.appendChild(document.createElement('div'));
console.log(p.innerHTML); // "<div></div>"`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const divInP: ArticleData = {
  id: "div-in-p",
  title: "Может ли div быть внутри p",
  links: [readAbout("p", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/p")],
  Body,
};
