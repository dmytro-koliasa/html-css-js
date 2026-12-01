import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Строка в массив:</strong> <strong>split(разделитель)</strong> делит по
          разделителю. <strong>Array.from(str)</strong> и <strong>[...str]</strong> делят{" "}
          <strong>по символам</strong>, не разрывая символы вне основной плоскости Unicode
          (например, эмодзи). <strong>split("")</strong> режет по 16-битным единицам и{" "}
          <strong>разрывает такие символы</strong>.
        </Text>
        <Text>
          <strong>Подстрока:</strong> <strong>slice(от, до)</strong>: принимает отрицательные
          индексы, конец не включается. <strong>substring(от, до)</strong> не принимает
          отрицательные (считает их нулём) и меняет аргументы местами, если они в обратном порядке.{" "}
          <strong>at(-1)</strong> возвращает символ. <strong>substr()</strong> устарел.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`console.log("a,b,c".split(","));          // [ 'a', 'b', 'c' ]
console.log([..."abc"]);                  // [ 'a', 'b', 'c' ]
console.log("😀a".split("").length);      // 3
console.log([..."😀a"].length);           // 2

const s = "JavaScript";
console.log(s.slice(0, 4));               // Java
console.log(s.slice(-6));                 // Script
console.log(s.substring(4, 0));           // Java
console.log(s.slice(4, 0) === "");        // true
console.log(s.at(-1));                    // t`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsStringsSplitSubstring: ArticleData = {
  id: "strings-split-substring",
  title: "Строка в массив и подстрока",
  links: [
    readAbout(
      "split",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split",
    ),
    readAbout(
      "slice",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice",
    ),
  ],
  Body,
};
