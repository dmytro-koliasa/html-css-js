import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Prepack</strong> это инструмент Facebook, который{" "}
          <strong>выполнял часть кода JavaScript ещё при сборке</strong> (частичное вычисление) и
          оставлял в результате готовые значения, чтобы <strong>ускорить запуск</strong>.
        </Text>
        <Text>
          <strong>Статус:</strong> <strong>проект перестали развивать</strong>, репозиторий в архиве
          с февраля 2022 года. В новых проектах его не используют.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: global есть не везде
// до
(function () {
   function fib(x) { return x <= 1 ? x : fib(x - 1) + fib(x - 2); }
   global.result = fib(10);
})();`}</CodeBlock>
        <CodeBlock>{`// идея: после Prepack остаётся готовое значение
(function () {
   result = 55;
})();`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingPrepack: ArticleData = {
  id: "prepack",
  title: "Prepack",
  links: [readAbout("Prepack", "https://github.com/facebook/prepack")],
  Body,
};
