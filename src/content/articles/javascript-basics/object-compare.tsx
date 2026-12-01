import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>== и ===</strong> сравнивают объекты <strong>по ссылке</strong>: два одинаковых по
          содержимому объекта не равны.
        </Text>
        <Text>
          <strong>Поверхностное сравнение:</strong> сравнить число ключей и значения каждого ключа.
        </Text>
        <Text>
          <strong>Через JSON.stringify:</strong> работает только для простых данных, зависит от
          порядка ключей, теряет undefined и функции.
        </Text>
        <Text>
          <strong>Глубокое сравнение:</strong> своя рекурсивная функция или библиотека (
          <strong>lodash.isEqual</strong>).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const a = { x: 1 };
const b = { x: 1 };

console.log(a === b);                                          // false
console.log(JSON.stringify(a) === JSON.stringify(b));          // true

const shallowEqual = (p, q) =>
   Object.keys(p).length === Object.keys(q).length &&
   Object.keys(p).every((k) => p[k] === q[k]);

console.log(shallowEqual(a, b));                               // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsObjectCompare: ArticleData = {
  id: "object-compare",
  title: "Сравнение объектов",
  links: [
    readAbout(
      "сравнение",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness",
    ),
  ],
  Body,
};
