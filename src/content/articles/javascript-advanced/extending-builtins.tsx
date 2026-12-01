import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Плюсы:</strong> удобные методы под рукой, одинаковый вызов во всём коде.
        </Text>
        <Text>
          <strong>Минусы:</strong> <strong>конфликт с будущим стандартом</strong> (появится метод с
          таким именем и другим поведением, как было с Array.prototype.flatten и contains),
          конфликты между библиотеками, лишние свойства при обходе for...in, трудно искать причину
          ошибок.
        </Text>
        <Text>
          <strong>Допустимо:</strong> <strong>полифилы</strong>, которые повторяют уже стандартный
          метод точно по спецификации.
        </Text>
        <Text>
          <strong>Лучше:</strong> отдельные функции или <strong>подкласс</strong> (
          <strong>class Stack extends Array</strong>).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`class Stack extends Array {
   peek() {
      return this[this.length - 1];
   }
}

const s = Stack.of(1, 2, 3);
console.log(s.peek());                // 3
console.log(s instanceof Array);      // true
console.log(Array.isArray(s));        // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedExtendingBuiltins: ArticleData = {
  id: "extending-builtins",
  title: "Расширение встроенных объектов",
  links: [
    readAbout(
      "наследование от Array",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends",
    ),
  ],
  Body,
};
