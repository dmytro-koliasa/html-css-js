import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>data-атрибуты</strong> это <strong>пользовательские данные</strong>, которые
          хранятся в HTML-элементе и доступны из JavaScript и CSS. Придуманы для данных, нужных
          скрипту или стилю, но не предназначенных для показа.
        </Text>
        <Text>
          <strong>Доступ:</strong> свойство <strong>dataset</strong>, имена в{" "}
          <strong>camelCase</strong>: data-user-id это dataset.userId.
        </Text>
        <Text>
          <strong>Что хранить:</strong> <strong>только строки</strong>. Числа и логические значения
          придётся преобразовать.
        </Text>
        <Text>
          <strong>Объекты и массивы:</strong> сериализуйте через <strong>JSON.stringify</strong> и
          читайте через <strong>JSON.parse</strong>.
        </Text>
        <Text>
          <strong>CSS:</strong> селектор [data-state="open"] и функция attr().
        </Text>
        <Text>
          <strong>Не храните секреты</strong>, они видны в разметке.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<div id="card" data-user-id="42" data-tags='["a","b"]'></div>`}</CodeBlock>
        <CodeBlock>{`const card = document.getElementById("card");

console.log(card.dataset.userId);                    // 42
console.log(typeof card.dataset.userId);             // string
console.log(JSON.parse(card.dataset.tags));          // ["a","b"]

card.dataset.config = JSON.stringify({ size: 2 });
console.log(card.getAttribute("data-config"));       // {"size":2}
console.log(JSON.parse(card.dataset.config).size);   // 2`}</CodeBlock>
        <CodeBlock lang="css">{`[data-state="open"] { display: block; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiDataAttributes: ArticleData = {
  id: "data-attributes",
  title: "data-атрибуты",
  links: [
    readAbout(
      "data-*",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/data-*",
    ),
    readAbout("dataset", "https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset"),
  ],
  Body,
};
