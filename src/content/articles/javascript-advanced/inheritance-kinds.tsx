import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Функциональное наследование</strong> (Крокфорд):{" "}
          <strong>фабричная функция</strong> создаёт объект и дополняет его методами. Приватность
          через <strong>замыкания</strong>, но методы <strong>дублируются в каждом объекте</strong>,
          а instanceof не работает.
        </Text>
        <Text>
          <strong>Прототипное:</strong> объекты берут свойства{" "}
          <strong>из цепочки прототипов</strong>. Методы общие, памяти меньше.
        </Text>
        <Text>
          <strong>Классовое (class):</strong> это <strong>синтаксис над прототипами</strong>, а не
          настоящие классы как в Java. Даёт extends, super, static, приватные поля, instanceof.
        </Text>
        <Text>
          <strong>Прототипное и классовое</strong> различаются прежде всего удобством записи: под
          капотом цепочка прототипов у обоих одна.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// функциональное
function person(name) {
   const that = {};
   that.getName = () => name;
   return that;
}
function employee(name, role) {
   const that = person(name);
   that.getRole = () => role;
   return that;
}
const e = employee("Аня", "dev");
console.log(e.getName(), e.getRole());       // Аня dev

// прототипное
const base = { hi() { return "hi"; } };
const child = Object.create(base);
console.log(child.hi());                     // hi

// классовое
class A { hi() { return "hi"; } }
class B extends A {}
console.log(new B().hi());                   // hi`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedInheritanceKinds: ArticleData = {
  id: "inheritance-kinds",
  title: "Виды наследования в JavaScript",
  links: [
    readAbout(
      "наследование",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    ),
    readAbout(
      "классы",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes",
    ),
  ],
  Body,
};
