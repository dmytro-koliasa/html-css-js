import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>__proto__</strong> это свойство <strong>любого объекта</strong>, которое
          показывает его прототип. Оно устарело, вместо него{" "}
          <strong>Object.getPrototypeOf()</strong> и <strong>Object.setPrototypeOf()</strong>.
        </Text>
        <Text>
          <strong>prototype</strong> (у функций и классов) это объект, который{" "}
          <strong>будет прототипом экземпляров</strong>, создаваемых через new.
        </Text>
        <Text>
          <strong>Связь:</strong> для объекта, созданного через new F(), верно{" "}
          <strong>obj.__proto__ === F.prototype</strong>.
        </Text>
        <Text>
          <strong>constructor.prototype</strong> это тот же объект prototype, только достаётся через
          свойство constructor экземпляра. Оно может оказаться <strong>неверным</strong>, если
          prototype заменили целиком.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`function F() {}
const f = new F();

console.log(f.__proto__ === F.prototype);                      // true
console.log(f.constructor === F);                              // true
console.log(F.prototype.constructor === F);                    // true
console.log(Object.getPrototypeOf(F) === Function.prototype);  // true
console.log(Object.getPrototypeOf(f) === F.prototype);         // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedProtoVsPrototype: ArticleData = {
  id: "proto-vs-prototype",
  title: "__proto__ и prototype",
  links: [
    readAbout(
      "__proto__",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/proto",
    ),
  ],
  Body,
};
