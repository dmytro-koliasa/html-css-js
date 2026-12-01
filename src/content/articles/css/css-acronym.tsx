import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>CSS</strong> расшифровывается как <strong>Cascading Style Sheets</strong>,
          «каскадные таблицы стилей».
        </Text>
        <Text>
          Это язык, который описывает, <strong>как выглядит документ</strong>: цвета, шрифты,
          отступы, расположение.
        </Text>
        <Text>
          <strong>Каскадные</strong> означает, что при нескольких подходящих правилах браузер по
          определённому порядку выбирает, какое значение победит.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* селектор { свойство: значение; } */
p {
   color: #282828;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssAcronym: ArticleData = {
  id: "css-acronym",
  title: "Что такое CSS",
  links: [readAbout("CSS", "https://developer.mozilla.org/ru/docs/Web/CSS")],
  Body,
};
