import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>async/await:</strong> оборачивать await в <strong>try/catch</strong>.
        </Text>
        <Text>
          <strong>Цепочки:</strong> завершать <strong>.catch()</strong>. <strong>finally</strong>{" "}
          для очистки.
        </Text>
        <Text>
          <strong>Параллельные задачи:</strong> <strong>Promise.all</strong> отклоняется при первой
          ошибке, <strong>allSettled</strong> собирает все результаты.
        </Text>
        <Text>
          <strong>Не пропустить:</strong> промис без обработчика вызывает{" "}
          <strong>unhandledrejection</strong>. Ошибка внутри setTimeout или события{" "}
          <strong>try/catch вокруг не поймает</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`async function risky() {
   throw new Error("boom");
}

async function main() {
   try {
      await risky();
   } catch (e) {
      console.log("caught", e.message);               // caught boom
   }

   const results = await Promise.allSettled([risky(), Promise.resolve(1)]);
   console.log(results.map((r) => r.status));         // [ 'rejected', 'fulfilled' ]
}

main();`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedAsyncErrorHandling: ArticleData = {
  id: "async-error-handling",
  title: "Обработка ошибок в асинхронном коде",
  links: [
    readAbout(
      "обработка ошибок",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
    ),
  ],
  Body,
};
