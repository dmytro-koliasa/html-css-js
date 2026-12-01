import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Глобальная:</strong> доступна везде. <strong>Функциональная:</strong> внутри
          функции (для var). <strong>Блочная:</strong> внутри фигурных скобок (для let и const).{" "}
          <strong>Модульная:</strong> у каждого ES-модуля своя область.
        </Text>
        <Text>
          <strong>Лексическая область:</strong> видимость определяется{" "}
          <strong>местом в коде</strong>, а не местом вызова.
        </Text>
        <Text>
          <strong>Цепочка областей:</strong> имя ищется в текущей области, затем во внешних, и так
          до глобальной.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const g = "global";

function f() {
   const fn = "function";
   {
      const block = "block";
      console.log(g, fn, block);      // global function block
   }
   console.log(typeof block);         // undefined
}

f();`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsScopes: ArticleData = {
  id: "scopes",
  title: "Области видимости",
  links: [
    readAbout("область видимости", "https://developer.mozilla.org/en-US/docs/Glossary/Scope"),
  ],
  Body,
};
