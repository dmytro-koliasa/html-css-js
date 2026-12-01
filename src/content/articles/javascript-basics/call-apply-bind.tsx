import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          Все три <strong>задают this</strong> при вызове функции.
        </Text>
        <Text>
          <strong>call(контекст, арг1, арг2)</strong> вызывает функцию <strong>сразу</strong>,
          аргументы по одному.
        </Text>
        <Text>
          <strong>apply(контекст, [арг1, арг2])</strong> вызывает <strong>сразу</strong>, аргументы{" "}
          <strong>массивом</strong>.
        </Text>
        <Text>
          <strong>bind(контекст, арг1)</strong> <strong>не вызывает</strong>, а возвращает{" "}
          <strong>новую функцию</strong> с привязанным this и, при желании, первыми аргументами.
          Привязка постоянна, повторный bind её не меняет.
        </Text>
        <Text>
          <strong>Привязка контекста</strong> (context binding) нужна, когда метод передают как
          колбэк и он теряет объект.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`function greet(greeting, punct) {
   return greeting + ", " + this.name + punct;
}

const user = { name: "Аня" };

console.log(greet.call(user, "Привет", "!"));      // Привет, Аня!
console.log(greet.apply(user, ["Привет", "!"]));   // Привет, Аня!

const bound = greet.bind(user, "Привет");
console.log(bound("?"));                            // Привет, Аня?`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsCallApplyBind: ArticleData = {
  id: "call-apply-bind",
  title: "call, apply и bind",
  links: [
    readAbout(
      "call",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call",
    ),
    readAbout(
      "apply",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/apply",
    ),
    readAbout(
      "bind",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind",
    ),
  ],
  Body,
};
