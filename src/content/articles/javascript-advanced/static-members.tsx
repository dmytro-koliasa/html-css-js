import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>static</strong> метод или свойство принадлежит <strong>самому классу</strong>, а
          не экземплярам. Вызывается как <strong>ClassName.method()</strong>.
        </Text>
        <Text>
          <strong>Зачем:</strong> вспомогательные функции без состояния (Math.max),{" "}
          <strong>фабричные методы</strong>, константы, <strong>счётчики</strong> и общие данные
          класса, кеши.
        </Text>
        <Text>
          Подклассы <strong>наследуют</strong> статические члены. Внутри статического метода this
          это сам класс.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`class MathUtil {
   static PI2 = Math.PI * 2;
   static clamp(n, min, max) {
      return Math.min(Math.max(n, min), max);
   }
}
console.log(MathUtil.clamp(15, 0, 10));      // 10

class User {
   static count = 0;
   constructor() {
      User.count++;
   }
   static create() {
      return new User();
   }
}

User.create();
User.create();
console.log(User.count);                     // 2
console.log(typeof new User().count);        // undefined`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedStaticMembers: ArticleData = {
  id: "static-members",
  title: "Статические члены класса",
  links: [
    readAbout(
      "static",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/static",
    ),
  ],
  Body,
};
