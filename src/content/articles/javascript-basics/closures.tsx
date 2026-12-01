import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Замыкание</strong> это функция вместе с{" "}
          <strong>доступом к переменным внешней области</strong>, где она была создана. Доступ
          сохраняется, даже когда внешняя функция уже завершилась.
        </Text>
        <Text>
          <strong>Зачем:</strong> <strong>приватные данные</strong>, счётчики, фабрики функций,
          мемоизация, обработчики событий и колбэки.
        </Text>
        <Text>
          <strong>Осторожно:</strong> замыкание держит переменные в памяти, что может привести к
          утечкам.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`function counter() {
   let count = 0;                 // недоступно снаружи
   return () => ++count;
}

const next = counter();
console.log(next());              // 1
console.log(next());              // 2

const other = counter();       // у каждой функции своя переменная
console.log(other());             // 1`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsClosures: ArticleData = {
  id: "closures",
  title: "Замыкания",
  links: [
    readAbout(
      "замыкания",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures",
    ),
  ],
  Body,
};
