import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>typeof</strong> для массива даёт "object", поэтому массив им не распознать.
        </Text>
        <Text>
          <strong>instanceof Array</strong> проверяет цепочку прототипов. Он{" "}
          <strong>не сработает для массива из другого окна</strong> (iframe, другой контекст): у
          него свой конструктор Array.
        </Text>
        <Text>
          <strong>Array.isArray()</strong> определяет массив{" "}
          <strong>независимо от контекста</strong>, это правильный способ.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const arr = [1];
console.log(typeof arr);               // object
console.log(arr instanceof Array);     // true
console.log(Array.isArray(arr));       // true
console.log(Array.isArray({ length: 0 })); // false`}</CodeBlock>
        <CodeBlock>{`// skip: нужна страница с iframe
const frameArray = frame.contentWindow.Array.of(1);
console.log(frameArray instanceof Array);  // false
console.log(Array.isArray(frameArray));    // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsArrayIsarray: ArticleData = {
  id: "array-isarray",
  title: "Массив и instanceof",
  links: [
    readAbout(
      "Array.isArray",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray",
    ),
  ],
  Body,
};
