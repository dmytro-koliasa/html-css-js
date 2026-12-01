import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>class</strong> это синтаксис над теми же прототипами, но с отличиями:
        </Text>
        <Text>
          <strong>Вызов без new</strong> для класса даёт <strong>TypeError</strong>, а функция
          выполнится как обычная и испортит this.
        </Text>
        <Text>
          <strong>Строгий режим</strong> внутри класса включён всегда.{" "}
          <strong>Методы не перечисляются</strong> в for...in, у функции-конструктора они
          перечисляемые.
        </Text>
        <Text>
          <strong>Нет подъёма:</strong> до объявления класс недоступен (TDZ), как у let.
        </Text>
        <Text>
          <strong>Дополнительно:</strong> extends и super, static, приватные поля #, геттеры и
          сеттеры.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`function Old(name) {
   this.name = name;
}

class New {
   constructor(name) {
      this.name = name;
   }
}

console.log(typeof New);              // function

try {
   New("x");
} catch (e) {
   console.log(e.name);               // TypeError
}

console.log(Old("x"));                // undefined`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedClassVsConstructor: ArticleData = {
  id: "class-vs-constructor",
  title: "class и функция-конструктор",
  links: [
    readAbout(
      "классы",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes",
    ),
  ],
  Body,
};
