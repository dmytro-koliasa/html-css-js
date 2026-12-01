import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Анонимная функция</strong> не имеет собственного имени.
        </Text>
        <Text>
          <strong>Типичные применения:</strong> <strong>колбэки</strong> (map, filter, setTimeout,
          обработчики событий), <strong>IIFE</strong> (функция, которая вызывается сразу и создаёт
          свою область видимости), значения в объектах.
        </Text>
        <Text>
          <strong>Минус:</strong> в стеке ошибок видна как anonymous, поэтому для отладки иногда
          лучше давать имя.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const doubled = [1, 2, 3].map(function (n) {
   return n * 2;
});
console.log(doubled);             // [ 2, 4, 6 ]

(function () {
   const secret = 42;
   console.log(secret);           // 42
})();

// button.addEventListener("click", () => { ... });`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsAnonymousFunctions: ArticleData = {
  id: "anonymous-functions",
  title: "Анонимные функции",
  links: [
    readAbout("функции", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions"),
  ],
  Body,
};
