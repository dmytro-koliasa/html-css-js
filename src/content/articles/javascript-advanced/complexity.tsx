import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Временная сложность</strong> показывает, <strong>как растёт число шагов</strong>{" "}
          алгоритма при росте входных данных n. <strong>Пространственная</strong> показывает,{" "}
          <strong>сколько дополнительной памяти</strong> он требует.
        </Text>
        <Text>
          <strong>Записывается в O-нотации:</strong> <strong>O(1)</strong> константная,{" "}
          <strong>O(log n)</strong> логарифмическая (бинарный поиск), <strong>O(n)</strong> линейная
          (обход массива), <strong>O(n log n)</strong> (хорошая сортировка), <strong>O(n²)</strong>{" "}
          квадратичная (вложенные циклы).
        </Text>
        <Text>
          Важен <strong>порядок роста</strong>, а не точное время: константы отбрасываются.
        </Text>
        <Text>
          <strong>Пример компромисса:</strong> поиск дубликатов за O(n) с помощью Set требует O(n)
          дополнительной памяти.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const hasDuplicateSlow = (a) => a.some((x, i) => a.indexOf(x) !== i);   // O(n²), память O(1)
const hasDuplicateFast = (a) => new Set(a).size !== a.length;           // O(n), память O(n)

console.log(hasDuplicateSlow([1, 2, 1]), hasDuplicateFast([1, 2, 1]));  // true true
console.log(hasDuplicateSlow([1, 2, 3]), hasDuplicateFast([1, 2, 3]));  // false false`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedComplexity: ArticleData = {
  id: "complexity",
  title: "Временная и пространственная сложность",
  links: [readAbout("O-нотация", "https://developer.mozilla.org/en-US/docs/Glossary/Algorithm")],
  Body,
};
