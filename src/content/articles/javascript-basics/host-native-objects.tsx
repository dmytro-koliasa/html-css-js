import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Встроенные (native, built-in)</strong> объекты{" "}
          <strong>определены стандартом ECMAScript</strong> и есть в любом окружении: Object, Array,
          Date, Math, JSON, Promise.
        </Text>
        <Text>
          <strong>Хост-объекты</strong> предоставляет <strong>окружение</strong>: в браузере window,
          document, XMLHttpRequest, console, setTimeout; в Node.js process и require.
        </Text>
        <Text>
          <strong>Важно:</strong> поведение хост-объектов описано не в ECMAScript, а в стандартах
          окружения (DOM, HTML), поэтому их набор и детали <strong>зависят от среды</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`console.log(typeof Array);          // function
console.log(typeof Math);           // object
console.log(typeof globalThis);     // object
// window и document есть только в браузере, process только в Node.js`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsHostNativeObjects: ArticleData = {
  id: "host-native-objects",
  title: "Встроенные и хост-объекты",
  links: [
    readAbout(
      "объекты JavaScript",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects",
    ),
    readAbout("спецификация ECMAScript", "https://tc39.es/ecma262/"),
  ],
  Body,
};
