import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Синхронная</strong> функция выполняется <strong>до конца, блокируя</strong>{" "}
          остальной код: следующая строка ждёт.
        </Text>
        <Text>
          <strong>Асинхронная</strong> запускает операцию и{" "}
          <strong>сразу возвращает управление</strong>, а результат сообщает позже: колбэком,
          промисом или событием.
        </Text>
        <Text>
          <strong>Асинхронность не значит параллельность:</strong> код JavaScript по-прежнему
          выполняется в одном потоке. Параллельно работают только операции окружения (сеть,
          таймеры).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const out = [];

out.push("A");
setTimeout(() => out.push("C"), 0);     // выполнится позже
out.push("B");

console.log(out.join(" "));                          // A B
setTimeout(() => console.log(out.join(" ")), 5);     // A B C`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedSyncVsAsync: ArticleData = {
  id: "sync-vs-async",
  title: "Синхронные и асинхронные функции",
  links: [
    readAbout(
      "синхронность",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Introducing",
    ),
  ],
  Body,
};
