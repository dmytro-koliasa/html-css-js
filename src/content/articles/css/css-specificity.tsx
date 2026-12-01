import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Специфичность</strong> это вес селектора из трёх чисел <strong>(a, b, c)</strong>:{" "}
          <strong>a</strong> это количество id; <strong>b</strong> классы, атрибуты и псевдоклассы;{" "}
          <strong>c</strong> теги и псевдоэлементы.
        </Text>
        <Text>
          Сравнение идёт <strong>слева направо</strong>: один id сильнее любого количества классов.
        </Text>
        <Text>
          Универсальный селектор и комбинаторы веса не дают. В Selectors Level 3 у :not() считается
          только его аргумент.
        </Text>
        <Text>
          В новом уровне :is(), :not() и :has() берут вес самого сильного аргумента, а{" "}
          <strong>:where() всегда даёт ноль</strong>.
        </Text>
        <Text>
          <strong>Анимации и переходы не имеют своей специфичности:</strong> это отдельные ступени
          каскада. Переход сильнее всего, анимация сильнее обычных правил, но слабее !important.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`li { }                     /* 0,0,1 */
ul li.active { }           /* 0,1,2 */
#menu a:hover { }          /* 1,1,1 */
a[href]::after { }         /* 0,1,2 */
:where(#menu) a { }        /* 0,0,1 */
:is(#menu, .nav) a { }     /* 1,0,1 */`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssSpecificity: ArticleData = {
  id: "css-specificity",
  title: "Специфичность",
  links: [
    readAbout("специфичность", "https://developer.mozilla.org/ru/docs/Web/CSS/Specificity"),
    readAbout("расчёт по спецификации", "https://www.w3.org/TR/selectors-3/#specificity"),
  ],
  Body,
};
