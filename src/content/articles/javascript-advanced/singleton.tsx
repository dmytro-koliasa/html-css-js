import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Singleton</strong> гарантирует, что у класса <strong>один экземпляр</strong>, и
          даёт к нему общий доступ: настройки, подключение, кеш.
        </Text>
        <Text>
          <strong>В JavaScript:</strong> самый простой способ это <strong>объект-литерал</strong>{" "}
          или <strong>ES-модуль</strong>, который выполняется один раз, а все импортёры получают
          один и тот же объект.
        </Text>
        <Text>
          <strong>Минусы:</strong> скрытое <strong>глобальное состояние</strong>, сложность
          тестирования, жёсткие связи.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`class Config {
   static #instance;

   constructor() {
      if (Config.#instance) return Config.#instance;
      Config.#instance = this;
      this.debug = false;
   }
}

console.log(new Config() === new Config());   // true

// проще: объект один по определению
const settings = { theme: "dark" };`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedSingleton: ArticleData = {
  id: "singleton",
  title: "Singleton",
  links: [readAbout("Singleton", "https://refactoring.guru/ru/design-patterns/singleton")],
  Body,
};
