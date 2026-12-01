import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Стрелочные функции</strong> не имеют своего this: они берут его{" "}
          <strong>из окружающего кода</strong>.
        </Text>
        <Text>
          <strong>Раньше</strong> внутри колбэка приходилось сохранять контекст в переменную (
          <strong>var self = this</strong>) или использовать <strong>bind</strong>.
        </Text>
        <Text>
          <strong>Ограничения:</strong> у стрелочной функции нет своего arguments, её нельзя вызвать
          через new, и call, apply, bind не меняют её this. Не подходит как метод объекта, если
          нужен this объекта.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const timer = {
   seconds: 0,
   start() {
      [1, 2, 3].forEach(() => {
         this.seconds++;          // this это timer
      });
   },
};

timer.start();
console.log(timer.seconds);       // 3`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsThisEs6: ArticleData = {
  id: "this-es6",
  title: "this в ES6",
  links: [
    readAbout(
      "стрелочные функции",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions",
    ),
  ],
  Body,
};
