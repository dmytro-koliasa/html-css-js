import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Консоль:</strong> console.log, table, trace.
        </Text>
        <Text>
          <strong>Инструкция debugger</strong> ставит точку останова в коде.
        </Text>
        <Text>
          <strong>DevTools, Sources:</strong> точки останова (в том числе условные и logpoint), шаги
          выполнения, <strong>стек вызовов</strong>, просмотр переменных и выражений (watch), точки
          останова на XHR и изменении DOM.
        </Text>
        <Text>
          <strong>Network и Performance:</strong> запросы и узкие места.
        </Text>
        <Text>
          <strong>Source maps</strong> показывают исходный код вместо собранного.{" "}
          <strong>Node.js:</strong> node --inspect.
        </Text>
        <Text>
          <strong>Предотвращение:</strong> ESLint, TypeScript, автотесты.{" "}
          <strong>В продакшене:</strong> сервисы сбора ошибок.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`function calc(items) {
   debugger;                          // skip: остановка в DevTools
   return items.reduce((sum, n) => sum + n, 0);
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsJsDebugging: ArticleData = {
  id: "js-debugging",
  title: "Отладка JavaScript",
  links: [readAbout("отладка в Chrome", "https://developer.chrome.com/docs/devtools/javascript")],
  Body,
};
