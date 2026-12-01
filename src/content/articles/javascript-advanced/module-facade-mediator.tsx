import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Module:</strong> обособленный блок кода, который{" "}
          <strong>прячет внутренности и открывает только публичный интерфейс</strong>. В современном
          JavaScript это ES-модуль.
        </Text>
        <Text>
          <strong>Facade (фасад):</strong> <strong>простой интерфейс к сложной системе</strong>.
          Скрывает много вызовов за одним, как функция «сохранить заказ», внутри которой несколько
          запросов.
        </Text>
        <Text>
          <strong>Mediator (посредник):</strong> объект, через который компоненты{" "}
          <strong>общаются друг с другом</strong>, а не напрямую. Уменьшает связность.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// Facade
const audio = { start: () => "audio on" };
const video = { start: () => "video on" };

const call = {
   begin: () => [audio.start(), video.start()],
};
console.log(call.begin());                  // [ 'audio on', 'video on' ]

// Mediator
class Chat {
   users = [];
   join(user) {
      this.users.push(user);
      user.chat = this;
   }
   send(from, text) {
      this.users.filter((u) => u !== from).forEach((u) => u.receive(from.name, text));
   }
}

const inbox = [];
const make = (name) => ({ name, receive: (who, text) => inbox.push(name + " получил от " + who + ": " + text) });
const chat = new Chat();
const anna = make("Аня");
const oleg = make("Олег");
chat.join(anna);
chat.join(oleg);
chat.send(anna, "Привет");
console.log(inbox);                        // [ 'Олег получил от Аня: Привет' ]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedModuleFacadeMediator: ArticleData = {
  id: "module-facade-mediator",
  title: "Module, Facade и Mediator",
  links: [
    readAbout("Facade", "https://refactoring.guru/ru/design-patterns/facade"),
    readAbout("Mediator", "https://refactoring.guru/ru/design-patterns/mediator"),
  ],
  Body,
};
