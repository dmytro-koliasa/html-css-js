import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>===</strong> (строгое) сравнивает <strong>значение и тип</strong>, без
          преобразований.
        </Text>
        <Text>
          <strong>==</strong> (нестрогое) сначала <strong>приводит типы</strong>, и правила
          преобразования неочевидны.
        </Text>
        <Text>
          <strong>Почему важно:</strong> == даёт неожиданные результаты и скрытые ошибки. Обычно
          используют <strong>===</strong>.
        </Text>
        <Text>
          <strong>Исключение:</strong> <strong>x == null</strong> одновременно проверяет null и
          undefined.
        </Text>
        <Text>
          <strong>NaN не равен ничему, даже себе.</strong> Для надёжного сравнения есть{" "}
          <strong>Object.is()</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`console.log(1 == "1");               // true
console.log(1 === "1");              // false
console.log(0 == false);             // true
console.log(null == undefined);      // true
console.log(null === undefined);     // false
console.log([] == false);            // true
console.log(NaN === NaN);            // false
console.log(Object.is(NaN, NaN));    // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsEquality: ArticleData = {
  id: "equality",
  title: "== и ===",
  links: [
    readAbout(
      "сравнение",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness",
    ),
  ],
  Body,
};
