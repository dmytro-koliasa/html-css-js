import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Инициализация:</strong> document.readyState равно <strong>"loading"</strong>, идёт
          разбор HTML. Затем <strong>"interactive"</strong>: разбор закончен, скрипты defer
          выполняются. Затем <strong>"complete"</strong>: загружены и ресурсы.
        </Text>
        <Text>
          <strong>События загрузки:</strong> <strong>DOMContentLoaded</strong> (DOM построен),{" "}
          <strong>load</strong> (загружено всё: картинки, стили, фреймы),{" "}
          <strong>readystatechange</strong> при смене состояния.
        </Text>
        <Text>
          <strong>Выгрузка:</strong> <strong>beforeunload</strong> (можно запросить подтверждение),{" "}
          <strong>pagehide</strong> и <strong>visibilitychange</strong> (надёжные места для
          сохранения данных и отправки аналитики). <strong>unload</strong> устарел и не работает с
          кешем страниц.
        </Text>
        <Text>
          <strong>Цикл событий</strong> описан в отдельном вопросе.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`console.log(document.readyState);          // complete`}</CodeBlock>
        <CodeBlock>{`// skip: порядок событий при загрузке
document.addEventListener("readystatechange", () => console.log(document.readyState));
document.addEventListener("DOMContentLoaded", () => console.log("DOM готов"));
window.addEventListener("load", () => console.log("всё загружено"));
// loading → interactive → DOM готов → complete → всё загружено

document.addEventListener("visibilitychange", () => {
   if (document.visibilityState === "hidden") navigator.sendBeacon("/log", "bye");
});`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiDocumentLifecycle: ArticleData = {
  id: "document-lifecycle",
  title: "Жизненный цикл документа",
  links: [
    readAbout("readyState", "https://developer.mozilla.org/en-US/docs/Web/API/Document/readyState"),
    readAbout(
      "события жизненного цикла",
      "https://developer.mozilla.org/en-US/docs/Web/API/Window/load_event",
    ),
  ],
  Body,
};
