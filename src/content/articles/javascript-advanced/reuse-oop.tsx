import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Способы переиспользовать функции:</strong> вынести в <strong>функцию</strong>,
          передать как <strong>колбэк</strong> (функции высшего порядка),{" "}
          <strong>замыкания и фабрики</strong>, <strong>модули</strong>,{" "}
          <strong>call/apply/bind</strong>, <strong>композиция</strong> объектов (миксины),{" "}
          <strong>наследование</strong>.
        </Text>
        <Text>
          <strong>ООП</strong> это подход, где программа состоит из <strong>объектов</strong>,
          объединяющих <strong>данные и поведение</strong>. Объекты создают по шаблону (класс или
          прототип).
        </Text>
        <Text>
          <strong>Зачем:</strong> моделировать предметную область (пользователь, заказ), прятать
          детали, не повторять код, проще расширять большие программы.
        </Text>
        <Text>
          <strong>Практический смысл:</strong> общая логика лежит в одном месте, а меняется только
          то, что отличается.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const withLogging = (fn) => (...args) => {
   console.log("call", args);        // call [ 1, 2 ]
   return fn(...args);
};

const add = (a, b) => a + b;
console.log(withLogging(add)(1, 2)); // 3`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedReuseOop: ArticleData = {
  id: "reuse-oop",
  title: "Повторное использование кода и ООП",
  links: [
    readAbout(
      "объектно-ориентированный JavaScript",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming",
    ),
  ],
  Body,
};
