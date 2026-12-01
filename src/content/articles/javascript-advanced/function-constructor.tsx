import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Функция-конструктор</strong> это обычная функция, которую вызывают с{" "}
          <strong>new</strong>. Она создаёт новый объект, записывает его в this и возвращает.
        </Text>
        <Text>
          Название принято писать <strong>с заглавной буквы</strong>.
        </Text>
        <Text>
          <strong>prototype</strong> это свойство <strong>функции</strong>: объект, который станет{" "}
          <strong>прототипом для всех экземпляров</strong>, созданных этим конструктором. Методы
          кладут сюда, чтобы они были общими.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`function Person(name) {
   this.name = name;
}

Person.prototype.hi = function () {
   return "Привет, " + this.name;
};

const p = new Person("Аня");
console.log(p.hi());                                        // Привет, Аня
console.log(Object.getPrototypeOf(p) === Person.prototype); // true
console.log(p.constructor === Person);                      // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedFunctionConstructor: ArticleData = {
  id: "function-constructor",
  title: "Функция-конструктор и prototype",
  links: [
    readAbout(
      "конструкторы",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object_prototypes",
    ),
  ],
  Body,
};
