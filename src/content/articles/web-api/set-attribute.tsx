import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Добавить или изменить:</strong> <strong>setAttribute(имя, значение)</strong>.{" "}
          <strong>Прочитать:</strong> getAttribute (вернёт <strong>null</strong>, если нет).{" "}
          <strong>Проверить:</strong> hasAttribute. <strong>Удалить:</strong> removeAttribute.{" "}
          <strong>Переключить булев:</strong> toggleAttribute. <strong>Все атрибуты:</strong>{" "}
          element.attributes.
        </Text>
        <Text>
          Значения атрибутов <strong>всегда строки</strong>. Для многих атрибутов есть{" "}
          <strong>свойства</strong> (link.href, input.value), удобнее работать с ними.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<a id="link" href="/a">Ссылка</a>`}</CodeBlock>
        <CodeBlock>{`const link = document.getElementById("link");

link.setAttribute("target", "_blank");
console.log(link.getAttribute("target"));            // _blank
console.log(link.hasAttribute("rel"));               // false

link.toggleAttribute("hidden");
console.log(link.hidden);                            // true

link.removeAttribute("target");
console.log(link.getAttribute("target"));            // null

link.href = "/b";                                    // через свойство
console.log(link.getAttribute("href"));              // /b
console.log([...link.attributes].map((a) => a.name)); // ["id","href","hidden"]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiSetAttribute: ArticleData = {
  id: "set-attribute",
  title: "Атрибуты узла",
  links: [
    readAbout("атрибуты", "https://developer.mozilla.org/en-US/docs/Web/API/Element/setAttribute"),
  ],
  Body,
};
