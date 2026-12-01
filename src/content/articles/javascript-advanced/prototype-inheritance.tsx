import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          У каждого объекта есть скрытая ссылка <strong>[[Prototype]]</strong> на другой объект, его{" "}
          <strong>прототип</strong>.
        </Text>
        <Text>
          <strong>Поиск свойства:</strong> сначала в самом объекте, затем в его прототипе, потом в
          прототипе прототипа и так до <strong>null</strong>. Это{" "}
          <strong>цепочка прототипов</strong>.
        </Text>
        <Text>
          <strong>Запись</strong> всегда идёт в сам объект и не меняет прототип.
        </Text>
        <Text>
          Задать прототип можно через <strong>Object.create()</strong>, конструктор с new или{" "}
          <strong>class extends</strong>. Прочитать через <strong>Object.getPrototypeOf()</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const animal = {
   eats: true,
   walk() { return "walk"; },
};

const rabbit = Object.create(animal);
rabbit.jumps = true;

console.log(rabbit.eats);                                 // true
console.log(rabbit.walk());                               // walk
console.log(Object.getPrototypeOf(rabbit) === animal);    // true
console.log(Object.hasOwn(rabbit, "eats"));               // false

animal.eats = false;
console.log(rabbit.eats);                                 // false`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedPrototypeInheritance: ArticleData = {
  id: "prototype-inheritance",
  title: "Прототипное наследование",
  links: [
    readAbout(
      "цепочка прототипов",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    ),
  ],
  Body,
};
