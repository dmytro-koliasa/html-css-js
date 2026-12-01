import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Колбэки:</strong> по соглашению <strong>первый аргумент это ошибка</strong>{" "}
          (error-first). Исключение, выброшенное в асинхронном колбэке,{" "}
          <strong>try/catch снаружи не поймает</strong>.
        </Text>
        <Text>
          <strong>Промисы:</strong> ошибки идут по цепочке до ближайшего <strong>.catch()</strong>.
          Исключение внутри then превращается в отклонённый промис.
        </Text>
        <Text>
          <strong>async/await:</strong> обычный <strong>try/catch</strong> вокруг await.
        </Text>
        <Text>
          <strong>Несколько промисов:</strong> Promise.allSettled() ждёт все и сообщает о каждом
          результате.
        </Text>
        <Text>
          <strong>Нельзя оставлять промис без обработки:</strong> это даёт событие
          unhandledrejection.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const fail = () => Promise.reject(new Error("fail"));

fail().catch((e) => console.log(e.message));        // fail

(async () => {
   try {
      await fail();
   } catch (e) {
      console.log("async", e.message);              // async fail
   }
})();

Promise.allSettled([fail(), Promise.resolve(1)])
   .then((r) => console.log(r.map((x) => x.status)));   // [ 'rejected', 'fulfilled' ]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsAsyncErrors: ArticleData = {
  id: "async-errors",
  title: "Обработка ошибок в колбэках и промисах",
  links: [
    readAbout(
      "промисы",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
    ),
  ],
  Body,
};
