import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>По значению:</strong> примитивы. Копия независима от оригинала.
        </Text>
        <Text>
          <strong>По ссылке:</strong> объекты, массивы, функции. Копируется <strong>ссылка</strong>,
          а объект остаётся один.
        </Text>
        <Text>
          <strong>В функцию</strong> значение всегда передаётся копированием, но для объекта
          копируется <strong>ссылка</strong>: функция может <strong>изменить объект</strong>, но не
          может подменить его снаружи.
        </Text>
        <Text>
          <strong>Почему важно:</strong> изменение объекта влияет на всех, у кого есть ссылка. Для
          копии нужно клонирование.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`let a = 1;
let b = a;
b = 2;
console.log(a);                  // 1

const o1 = { n: 1 };
const o2 = o1;
o2.n = 2;
console.log(o1.n);               // 2

function change(obj) {
   obj.n = 99;
   obj = { n: 0 };               // подмена только внутри функции
}

change(o1);
console.log(o1.n);               // 99`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsReferenceVsValue: ArticleData = {
  id: "reference-vs-value",
  title: "Передача по значению и по ссылке",
  links: [readAbout("примитивы", "https://developer.mozilla.org/en-US/docs/Glossary/Primitive")],
  Body,
};
