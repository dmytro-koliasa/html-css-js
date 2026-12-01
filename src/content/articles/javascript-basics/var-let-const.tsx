import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>var:</strong> область видимости <strong>функция</strong>, поднимается со значением
          undefined, можно объявить повторно. Остаётся в старом коде.
        </Text>
        <Text>
          <strong>let:</strong> область видимости <strong>блок</strong>, недоступна до объявления,
          повторное объявление в той же области запрещено.
        </Text>
        <Text>
          <strong>const:</strong> как let, но <strong>нельзя переназначить</strong>. Объекты внутри
          можно менять.
        </Text>
        <Text>
          <strong>Практика:</strong> по умолчанию const, а let когда значение меняется. var не
          используют.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`if (true) {
   var a = 1;
   let b = 2;
   const c = 3;
}

console.log(a);                  // 1
console.log(typeof b);           // undefined

const obj = { x: 1 };
obj.x = 2;
console.log(obj.x);              // 2

try {
   obj = {};
} catch (e) {
   console.log(e.name);          // TypeError
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsVarLetConst: ArticleData = {
  id: "var-let-const",
  title: "var, let и const",
  links: [
    readAbout(
      "let",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let",
    ),
    readAbout(
      "const",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const",
    ),
  ],
  Body,
};
