import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Да, место имеет значение:</strong> оно определяет область видимости и момент,
          когда переменная доступна.
        </Text>
        <Text>
          <strong>Объявляйте как можно ближе к использованию</strong> и в самой узкой области: так
          меньше побочных эффектов.
        </Text>
        <Text>
          <strong>var в блоке</strong> выходит наружу, а let и const остаются внутри.
        </Text>
        <Text>
          <strong>В цикле</strong> let создаёт <strong>новую переменную на каждой итерации</strong>,
          а var одну на весь цикл. Из-за этого замыкания в циклах с var ведут себя неожиданно.
        </Text>
        <Text>
          <strong>Скорость</strong> от места объявления практически не зависит.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const withVar = [];
for (var i = 0; i < 3; i++) withVar.push(() => i);
console.log(withVar.map((f) => f()));      // [ 3, 3, 3 ]

const withLet = [];
for (let j = 0; j < 3; j++) withLet.push(() => j);
console.log(withLet.map((f) => f()));      // [ 0, 1, 2 ]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsDeclarationPlace: ArticleData = {
  id: "declaration-place",
  title: "Где объявлять переменные",
  links: [
    readAbout(
      "let",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let",
    ),
  ],
  Body,
};
