import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Кроссдоменный доступ к окну или фрейму <strong>сильно ограничен</strong>. Для чужого
          источника разрешены:
        </Text>
        <Text>
          <strong>Методы:</strong> <strong>postMessage()</strong>, <strong>close()</strong>,{" "}
          <strong>focus()</strong>, <strong>blur()</strong>.
        </Text>
        <Text>
          <strong>Свойства для чтения:</strong> <strong>closed</strong>, <strong>frames</strong>,{" "}
          <strong>length</strong>, <strong>opener</strong>, <strong>parent</strong>,{" "}
          <strong>self</strong>, <strong>top</strong>, <strong>window</strong>.
        </Text>
        <Text>
          <strong>Location:</strong> можно <strong>изменить адрес</strong> (
          <strong>location.href</strong> только на запись, а также метод{" "}
          <strong>location.replace()</strong>), но прочитать адрес нельзя.
        </Text>
        <Text>
          Остальное (document, содержимое, cookie) <strong>недоступно</strong>: попытка вызывает{" "}
          <strong>SecurityError</strong>. Для общения источники используют{" "}
          <strong>postMessage</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: нужны два окна разных источников
const child = window.open("https://other.example/");

child.postMessage({ hello: "world" }, "https://other.example");   // можно
child.closed;                                                      // можно
child.document;                                                    // SecurityError

window.addEventListener("message", (event) => {
   if (event.origin !== "https://other.example") return;          // всегда проверяйте источник
   console.log(event.data);
});`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securityWindowCrossOrigin: ArticleData = {
  id: "window-cross-origin",
  title: "Что доступно у window между источниками",
  links: [
    readAbout(
      "Window между источниками",
      "https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy#cross-origin_script_api_access",
    ),
  ],
  Body,
};
