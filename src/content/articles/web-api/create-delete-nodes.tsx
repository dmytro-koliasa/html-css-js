import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Создать:</strong> <strong>createElement</strong>, <strong>createTextNode</strong>,{" "}
          <strong>cloneNode(true)</strong> (с вложенным), готовый шаблон <strong>template</strong>.{" "}
          <strong>Вставить:</strong> <strong>append</strong>, <strong>prepend</strong>,{" "}
          <strong>before</strong>, <strong>after</strong>, <strong>replaceWith</strong>,
          insertAdjacentHTML. <strong>Удалить:</strong> <strong>remove()</strong>.
        </Text>
        <Text>
          <strong>Практики:</strong> собирать поддерево <strong>вне документа</strong> и вставлять
          один раз; для текста использовать <strong>textContent</strong>, а не innerHTML (иначе{" "}
          <strong>XSS</strong>); вешать обработчики через делегирование; удалять обработчики вместе
          с узлами.
        </Text>
        <Text>
          <strong>Проблемы DOM:</strong> операции <strong>медленные</strong>, каждое изменение может
          вызвать пересчёт раскладки; живые коллекции меняются при обходе.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const ul = document.createElement("ul");
const li = document.createElement("li");
li.textContent = "Один";
ul.append(li);
document.body.append(ul);
console.log(ul.outerHTML);                           // <ul><li>Один</li></ul>

ul.prepend(li.cloneNode(true));
li.remove();
console.log(ul.children.length);                     // 1

const div = document.createElement("div");
div.textContent = '<img src=x onerror="alert(1)">';  // безопасно: это текст
console.log(div.innerHTML);                          // &lt;img src=x onerror="alert(1)"&gt;`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiCreateDeleteNodes: ArticleData = {
  id: "create-delete-nodes",
  title: "Создание и удаление узлов",
  links: [
    readAbout(
      "createElement",
      "https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement",
    ),
    readAbout(
      "ChildNode.remove",
      "https://developer.mozilla.org/en-US/docs/Web/API/Element/remove",
    ),
  ],
  Body,
};
