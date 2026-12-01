import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>log, info, warn, error, debug</strong> выводят сообщения разных уровней. warn и
          error подсвечиваются, а error показывает стек.
        </Text>
        <Text>
          <strong>table</strong> выводит массив или объект таблицей. <strong>group</strong> и{" "}
          <strong>groupEnd</strong> вкладывают вывод. <strong>time</strong> и{" "}
          <strong>timeEnd</strong> измеряют время. <strong>count</strong> считает вызовы.{" "}
          <strong>assert</strong> выводит сообщение, если условие ложно. <strong>trace</strong>{" "}
          печатает стек вызовов. <strong>dir</strong> показывает объект как дерево.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: нужна консоль браузера
console.log("обычное сообщение");
console.warn("предупреждение");
console.error("ошибка");

console.table([{ id: 1, name: "Аня" }, { id: 2, name: "Олег" }]);

console.group("Группа");
console.log("внутри");
console.groupEnd();

console.time("loop");
for (let i = 0; i < 1e6; i++);
console.timeEnd("loop");`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsConsoleMethods: ArticleData = {
  id: "console-methods",
  title: "Методы console",
  links: [readAbout("console", "https://developer.mozilla.org/en-US/docs/Web/API/console")],
  Body,
};
