import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Способы:</strong> литерал <strong>&#123;&#125;</strong> (основной),{" "}
          <strong>new Object()</strong>, <strong>Object.create(прототип)</strong>,{" "}
          <strong>функция-конструктор или класс с new</strong>,{" "}
          <strong>Object.fromEntries()</strong>.
        </Text>
        <Text>
          <strong>Объект и массив:</strong> объект хранит значения <strong>по ключам</strong> без
          гарантии «длины» и индексов, у массива есть{" "}
          <strong>индексы, length и методы работы со списком</strong>. Массив это особый объект.
          Распознать его можно через Array.isArray().
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const o1 = { a: 1 };
const proto = { inherited: true };
const o2 = Object.create(proto);
o2.own = 1;

console.log(o2.inherited);                     // true
console.log(Object.fromEntries([["x", 1]]));   // { x: 1 }

class User {
   constructor(name) { this.name = name; }
}
console.log(new User("Аня"));                  // User { name: 'Аня' }
console.log(Array.isArray(o1));                // false`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsObjectCreate: ArticleData = {
  id: "object-create",
  title: "Создание объектов",
  links: [
    readAbout(
      "объекты",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects",
    ),
  ],
  Body,
};
