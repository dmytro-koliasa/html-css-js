import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Паттерн</strong> это <strong>проверенное типовое решение</strong> повторяющейся
          задачи проектирования. Это не готовый код, а описание подхода.
        </Text>
        <Text>
          <strong>Группы:</strong> <strong>порождающие</strong> (создание объектов: Singleton,
          Factory), <strong>структурные</strong> (состав объектов: Facade, Decorator, Proxy),{" "}
          <strong>поведенческие</strong> (взаимодействие: Observer, Strategy, Mediator).
        </Text>
        <Text>
          <strong>Зачем предложены:</strong> чтобы не изобретать решение заново, у разработчиков был{" "}
          <strong>общий язык</strong>, а код получался гибким.
        </Text>
        <Text>
          <strong>Где используются:</strong> события и подписки в браузере (Observer), модули,
          компоненты, хранилища состояния, обёртки над API (Facade).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// Observer: подписка на события
class Emitter {
   #handlers = {};
   on(event, fn) {
      (this.#handlers[event] ||= []).push(fn);
   }
   emit(event, data) {
      (this.#handlers[event] || []).forEach((fn) => fn(data));
   }
}

const emitter = new Emitter();
emitter.on("hi", (name) => console.log("Привет, " + name));   // Привет, Аня
emitter.emit("hi", "Аня");`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedDesignPatterns: ArticleData = {
  id: "design-patterns",
  title: "Паттерны проектирования",
  links: [readAbout("паттерны проектирования", "https://refactoring.guru/ru/design-patterns")],
  Body,
};
