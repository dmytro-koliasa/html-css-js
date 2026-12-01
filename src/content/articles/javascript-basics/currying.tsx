import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Каррирование</strong> превращает функцию от нескольких аргументов в{" "}
          <strong>цепочку функций от одного</strong>: f(a, b, c) становится f(a)(b)(c).
        </Text>
        <Text>
          <strong>Преимущество:</strong> можно <strong>зафиксировать часть аргументов</strong> и
          получить новую функцию, готовую к повторному использованию. Это удобно в композиции и в
          функциональном стиле.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const add = (a) => (b) => a + b;
const add5 = add(5);
console.log(add5(3));             // 8

const curry = (fn) =>
   function curried(...args) {
      return args.length >= fn.length
         ? fn(...args)
         : (...more) => curried(...args, ...more);
   };

const sum = curry((a, b, c) => a + b + c);
console.log(sum(1)(2)(3));        // 6
console.log(sum(1, 2)(3));        // 6`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsCurrying: ArticleData = {
  id: "currying",
  title: "Каррирование",
  links: [readAbout("каррирование", "https://javascript.info/currying-partials")],
  Body,
};
