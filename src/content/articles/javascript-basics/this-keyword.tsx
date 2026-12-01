import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>this</strong> это <strong>контекст вызова</strong>. Его значение определяется тем,{" "}
          <strong>как вызвана функция</strong>, а не где она написана (кроме стрелочных).
        </Text>
        <Text>
          <strong>Обычная функция:</strong> в строгом режиме undefined, в обычном глобальный объект.
        </Text>
        <Text>
          <strong>Метод объекта:</strong> объект <strong>перед точкой</strong>.
        </Text>
        <Text>
          <strong>Конструктор (new):</strong> создаваемый объект.
        </Text>
        <Text>
          <strong>Обработчик события:</strong> элемент, на котором он сработал (
          <strong>event.currentTarget</strong>), если это не стрелочная функция.
        </Text>
        <Text>
          <strong>Стрелочная функция:</strong> <strong>this берётся из внешней области</strong> и не
          меняется при вызове.
        </Text>
        <Text>
          <strong>Явно:</strong> call, apply, bind.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`"use strict";

const user = {
   name: "Аня",
   hi() {
      return this.name;
   },
};

console.log(user.hi());           // Аня

const hi = user.hi;               // метод отделён от объекта
try {
   hi();
} catch (e) {
   console.log(e.name);           // TypeError
}

function Point(x) {
   this.x = x;
}
console.log(new Point(5).x);      // 5`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsThisKeyword: ArticleData = {
  id: "this-keyword",
  title: "Ключевое слово this",
  links: [
    readAbout(
      "this",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this",
    ),
  ],
  Body,
};
