import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>throw</strong> прерывает выполнение и <strong>передаёт ошибку</strong> ближайшему
          catch. Выбросить можно любое значение, но <strong>лучше объект Error</strong>: у него есть
          стек.
        </Text>
        <Text>
          <strong>Типы:</strong> любой встроенный (new TypeError(сообщение)) или{" "}
          <strong>свой класс</strong>, наследующий Error. Свойство <strong>cause</strong> сохраняет
          исходную причину.
        </Text>
        <Text>
          <strong>Повторный выброс:</strong> в catch можно обработать ошибку или выбросить дальше,
          если она не ваша.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`class ValidationError extends Error {
   constructor(message, field) {
      super(message);
      this.name = "ValidationError";
      this.field = field;
   }
}

try {
   throw new ValidationError("Пустое имя", "name");
} catch (e) {
   console.log(e instanceof ValidationError, e.name, e.field);  // true ValidationError name
}

const syntax = new SyntaxError("bad");
console.log(syntax.name, syntax.message);                       // SyntaxError bad

try {
   try {
      throw new Error("db");
   } catch (cause) {
      throw new Error("Не удалось сохранить", { cause });
   }
} catch (e) {
   console.log(e.message, "<-", e.cause.message);               // Не удалось сохранить <- db
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsThrow: ArticleData = {
  id: "throw",
  title: "Оператор throw",
  links: [
    readAbout(
      "throw",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw",
    ),
  ],
  Body,
};
