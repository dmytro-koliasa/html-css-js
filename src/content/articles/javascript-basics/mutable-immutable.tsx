import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Неизменяемые (immutable):</strong> все <strong>примитивы</strong>. Значение нельзя
          изменить, можно только создать новое. Строка "abc" остаётся "abc", а операции возвращают
          новую строку.
        </Text>
        <Text>
          <strong>Изменяемые (mutable):</strong> <strong>объекты</strong>, включая массивы и
          функции.
        </Text>
        <Text>
          <strong>Почему важно:</strong> примитивы копируются по значению, а объекты передаются по
          ссылке. Изменяя объект в одном месте, можно{" "}
          <strong>неожиданно изменить его в другом</strong>.
        </Text>
        <Text>
          <strong>const</strong> защищает <strong>переменную</strong> от переназначения, но не
          делает объект неизменяемым.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`let s = "abc";
s[0] = "X";                  // молча игнорируется
console.log(s);              // abc
console.log(s.toUpperCase()); // ABC
console.log(s);              // abc

const list = [1, 2];
list.push(3);                // объект изменён, хотя list это const
console.log(list);           // [ 1, 2, 3 ]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsMutableImmutable: ArticleData = {
  id: "mutable-immutable",
  title: "Изменяемые и неизменяемые типы",
  links: [readAbout("примитивы", "https://developer.mozilla.org/en-US/docs/Glossary/Primitive")],
  Body,
};
