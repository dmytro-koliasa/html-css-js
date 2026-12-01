import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Поверхностная копия:</strong> <strong>&#123; ...obj &#125;</strong> или{" "}
          <strong>Object.assign(&#123;&#125;, obj)</strong>. Вложенные объекты остаются{" "}
          <strong>общими</strong>.
        </Text>
        <Text>
          <strong>Глубокая копия:</strong> <strong>structuredClone(obj)</strong> копирует вложенное,
          даты, Map и Set, но <strong>не функции</strong> и узлы DOM.
        </Text>
        <Text>
          <strong>Через JSON:</strong> JSON.parse(JSON.stringify(obj)) теряет функции и undefined, а
          даты становятся строками.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const original = { a: 1, nested: { b: 2 } };

const shallow = { ...original };
shallow.nested.b = 99;
console.log(original.nested.b);                 // 99

const deep = structuredClone({ nested: { b: 2 } });
deep.nested.b = 5;
console.log(deep.nested.b);                     // 5

const viaJson = JSON.parse(JSON.stringify({ d: new Date(0), f() {}, u: undefined }));
console.log(viaJson);                           // { d: '1970-01-01T00:00:00.000Z' }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsObjectClone: ArticleData = {
  id: "object-clone",
  title: "Клонирование объектов",
  links: [
    readAbout(
      "structuredClone",
      "https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone",
    ),
  ],
  Body,
};
