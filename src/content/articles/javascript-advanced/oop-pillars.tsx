import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Инкапсуляция:</strong> данные и методы{" "}
          <strong>собраны вместе, а внутренности скрыты</strong>. В JavaScript это замыкания и{" "}
          <strong>приватные поля #name</strong>.
        </Text>
        <Text>
          <strong>Наследование:</strong> один объект{" "}
          <strong>получает свойства и методы другого</strong>. В JavaScript через прототипы и{" "}
          <strong>extends</strong>.
        </Text>
        <Text>
          <strong>Полиморфизм:</strong> разные объекты отвечают на один и тот же вызов{" "}
          <strong>по-своему</strong>. Достигается переопределением методов.
        </Text>
        <Text>
          <strong>Абстракция</strong> четвёртый столп: пользоваться объектом, не зная, как он
          устроен.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`class Animal {
   speak() { return "..."; }
}
class Dog extends Animal {
   speak() { return "Гав"; }
}
class Cat extends Animal {
   speak() { return "Мяу"; }
}

console.log([new Dog(), new Cat(), new Animal()].map((a) => a.speak()));  // [ 'Гав', 'Мяу', '...' ]

class Counter {
   #n = 0;
   inc() { return ++this.#n; }
}
const c = new Counter();
console.log(c.inc(), c.n);        // 1 undefined`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedOopPillars: ArticleData = {
  id: "oop-pillars",
  title: "Инкапсуляция, наследование, полиморфизм",
  links: [
    readAbout(
      "ООП",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming",
    ),
  ],
  Body,
};
