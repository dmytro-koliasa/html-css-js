import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>try:</strong> код, который может вызвать ошибку. <strong>catch:</strong>{" "}
          выполняется, <strong>если в try возникла ошибка</strong>. <strong>finally:</strong>{" "}
          выполняется <strong>всегда</strong>, даже после return и после ошибки.
        </Text>
        <Text>
          <strong>Порядок:</strong> try, затем catch (если была ошибка), затем finally.
        </Text>
        <Text>
          <strong>finally</strong> подходит для очистки: закрыть соединение, убрать индикатор
          загрузки. Если в finally есть return, он <strong>заменяет</strong> результат из try и
          catch.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const log = [];

function f() {
   try {
      log.push("try");
      throw new Error("x");
   } catch (e) {
      log.push("catch");
      return "result";
   } finally {
      log.push("finally");
   }
}

console.log(f(), log);   // result [ 'try', 'catch', 'finally' ]

function g() {
   try {
      return "from try";
   } finally {
      return "from finally";
   }
}
console.log(g());        // from finally`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsTryCatchFinally: ArticleData = {
  id: "try-catch-finally",
  title: "try, catch и finally",
  links: [
    readAbout(
      "try...catch",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch",
    ),
  ],
  Body,
};
