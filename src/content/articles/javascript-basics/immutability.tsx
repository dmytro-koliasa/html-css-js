import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Неизменяемый объект</strong> нельзя изменить после создания. Примитивы такие по
          определению.
        </Text>
        <Text>
          <strong>Плюсы:</strong> предсказуемость, безопасность при передаче, простое отслеживание
          изменений. <strong>Минусы:</strong> копирование при каждом изменении, лишняя память,
          неудобство.
        </Text>
        <Text>
          <strong>Object.freeze()</strong> запрещает менять, добавлять и удалять свойства, но{" "}
          <strong>только на первом уровне</strong>. Для вложенных нужна{" "}
          <strong>рекурсивная заморозка</strong> (deepFreeze). <strong>seal</strong> запрещает
          добавлять и удалять, значения менять можно.
        </Text>
        <Text>
          <strong>Проверка:</strong> Object.isFrozen(). В строгом режиме запись во frozen-объект
          вызывает <strong>TypeError</strong>, иначе молча игнорируется.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`"use strict";

const user = Object.freeze({ name: "Аня", tags: ["a"] });

try {
   user.name = "Олег";
} catch (e) {
   console.log(e.name);                       // TypeError
}

user.tags.push("b");
console.log(user.tags);                       // [ 'a', 'b' ]

const deepFreeze = (obj) => {
   Object.values(obj).forEach((v) => {
      if (typeof v === "object" && v !== null) deepFreeze(v);
   });
   return Object.freeze(obj);
};

const frozen = deepFreeze({ list: [1] });
try {
   frozen.list.push(2);
} catch (e) {
   console.log(e.name);                       // TypeError
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsImmutability: ArticleData = {
  id: "immutability",
  title: "Неизменяемые объекты и freeze",
  links: [
    readAbout(
      "Object.freeze",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze",
    ),
  ],
  Body,
};
