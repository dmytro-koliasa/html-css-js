import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Модули:</strong> код разбит на независимые файлы с чёткими входами и выходами
          (ES-модули).
        </Text>
        <Text>
          <strong>Разделение ответственности:</strong> отдельно данные, логика и отображение; слои и
          понятная структура папок.
        </Text>
        <Text>
          <strong>Компоненты</strong> и повторно используемые части,{" "}
          <strong>единое управление состоянием</strong>.
        </Text>
        <Text>
          <strong>Слабые связи:</strong> зависимости передаются снаружи, зависимости направлены в
          одну сторону.
        </Text>
        <Text>
          <strong>Качество:</strong> линтеры и форматирование, <strong>типы</strong> (TypeScript),{" "}
          <strong>тесты</strong>, код-ревью, документация.
        </Text>
        <Text>
          <strong>Производительность:</strong> ленивая загрузка модулей и разделение сборки на
          части.
        </Text>
        <Text>
          <strong>Паттерны:</strong> Module, Facade, Mediator, Observer.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: файлы проекта
// math.js
export const add = (a, b) => a + b;

// app.js
import { add } from "./math.js";
console.log(add(1, 2));

// ленивая загрузка
const { chart } = await import("./chart.js");`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedScalableCode: ArticleData = {
  id: "scalable-code",
  title: "Организация масштабируемого кода",
  links: [
    readAbout(
      "модули JavaScript",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    ),
  ],
  Body,
};
