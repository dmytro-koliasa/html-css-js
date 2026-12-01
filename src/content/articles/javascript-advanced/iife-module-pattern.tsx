import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>IIFE</strong> (Immediately Invoked Function Expression) это функция, которая{" "}
          <strong>создаётся и вызывается сразу</strong>. Создаёт собственную область видимости.
        </Text>
        <Text>
          <strong>Паттерн Module</strong> использует IIFE и замыкание: внутри{" "}
          <strong>приватные данные</strong>, а наружу возвращается объект с публичными методами.
        </Text>
        <Text>
          <strong>Revealing Module:</strong> все функции описаны внутри, а наружу выставлены по
          именам в конце.
        </Text>
        <Text>
          <strong>Другие частые паттерны:</strong> Singleton, Factory, Observer, Strategy,
          Decorator, Proxy, Prototype.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const counter = (function () {
   let count = 0;                           // приватная переменная

   return {
      inc: () => ++count,
      get: () => count,
   };
})();

counter.inc();
counter.inc();
console.log(counter.get());                 // 2
console.log(counter.count);                 // undefined`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedIifeModulePattern: ArticleData = {
  id: "iife-module-pattern",
  title: "IIFE и паттерн Module",
  links: [readAbout("IIFE", "https://developer.mozilla.org/en-US/docs/Glossary/IIFE")],
  Body,
};
