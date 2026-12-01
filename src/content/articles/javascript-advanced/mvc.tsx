import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>MVC</strong> расшифровывается как <strong>Model, View, Controller</strong>.
        </Text>
        <Text>
          <strong>Model</strong> данные и бизнес-логика. <strong>View</strong> отображение данных.{" "}
          <strong>Controller</strong> принимает действия пользователя и обновляет модель.
        </Text>
        <Text>
          <strong>MV\</strong>* это общее название семейства: <strong>MVP</strong> (посредник
          Presenter), <strong>MVVM</strong> (ViewModel связывает данные с отображением
          автоматически), и другие.
        </Text>
        <Text>
          <strong>В JavaScript:</strong> Backbone это MVC, Vue близок к MVVM, Angular работает с
          компонентами, а <strong>React</strong> отвечает только за View и подключается к хранилищам
          состояния.
        </Text>
        <Text>
          <strong>Зачем:</strong> разделить логику и отображение, упростить тестирование и замену
          интерфейса.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`class Model {
   #value = 0;
   #subscribers = [];
   subscribe(fn) { this.#subscribers.push(fn); }
   get value() { return this.#value; }
   set(v) {
      this.#value = v;
      this.#subscribers.forEach((fn) => fn(v));
   }
}

const model = new Model();
const view = { render: (v) => console.log("Счёт: " + v) };
const controller = { increment: () => model.set(model.value + 1) };

model.subscribe(view.render);
controller.increment();                     // Счёт: 1
controller.increment();                     // Счёт: 2`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedMvc: ArticleData = {
  id: "mvc",
  title: "MVC и MV*",
  links: [readAbout("MVC", "https://developer.mozilla.org/en-US/docs/Glossary/MVC")],
  Body,
};
