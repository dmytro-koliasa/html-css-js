import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Babel</strong> это транспайлер, который{" "}
          <strong>
            переводит современный синтаксис JavaScript в вариант, понятный старым браузерам
          </strong>{" "}
          (arrow-функции, классы, деструктуризация), а также <strong>JSX</strong> и TypeScript.
        </Text>
        <Text>
          <strong>Как работает:</strong> <strong>preset-env</strong> выбирает преобразования по
          списку нужных браузеров (<strong>targets</strong>). Новые{" "}
          <strong>встроенные функции</strong> (Promise, Array.from) он не добавляет, для этого нужны{" "}
          <strong>полифилы</strong> (core-js).
        </Text>
        <Text>
          <strong>Как развивается язык:</strong> стандарт ECMAScript выходит{" "}
          <strong>ежегодно</strong>, а новые возможности проходят через <strong>TC39</strong>:
          предложения идут по <strong>стадиям 0–4</strong>. Современные браузеры поддерживают почти
          всё сразу, поэтому Babel нужен реже.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{ "presets": [["@babel/preset-env", { "targets": "ie 11" }]] }`}</CodeBlock>
        <CodeBlock>{`// skip: до и после преобразования
// вход
const f = (a) => a ** 2;

// выход (проверено)
var f = function f(a) {
   return Math.pow(a, 2);
};`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingBabel: ArticleData = {
  id: "babel",
  title: "Babel и развитие JavaScript",
  links: [
    readAbout("Babel", "https://babeljs.io/docs/"),
    readAbout("предложения ECMAScript", "https://tc39.es/process-document/"),
  ],
  Body,
};
