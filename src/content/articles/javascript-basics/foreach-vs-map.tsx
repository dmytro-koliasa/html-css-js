import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>forEach</strong> просто <strong>обходит</strong> элементы ради{" "}
          <strong>побочных эффектов</strong> и возвращает undefined.
        </Text>
        <Text>
          <strong>map</strong> <strong>преобразует</strong> каждый элемент и возвращает{" "}
          <strong>новый массив</strong> той же длины.
        </Text>
        <Text>
          <strong>Что выбрать:</strong> map когда нужен результат (и можно строить цепочки), forEach
          когда нужно что-то выполнить: записать, вывести, отправить.
        </Text>
        <Text>
          <strong>Общее:</strong> оба не останавливаются досрочно (break не работает), оба
          пропускают пустые «дыры» и не ждут асинхронные колбэки.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const nums = [1, 2, 3];
console.log(nums.map((n) => n * 2));        // [ 2, 4, 6 ]
console.log(nums.forEach((n) => n * 2));    // undefined
console.log(nums.map((n) => n * 2).filter((n) => n > 2));   // [ 4, 6 ]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsForeachVsMap: ArticleData = {
  id: "foreach-vs-map",
  title: "forEach и map",
  links: [
    readAbout(
      "map",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
    ),
    readAbout(
      "forEach",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach",
    ),
  ],
  Body,
};
