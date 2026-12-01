import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>!optional</strong> относится не к переменным, а к <strong>@extend</strong>. Если
          расширяемого селектора нет, Sass по умолчанию <strong>выдаёт ошибку</strong>, а с
          !optional молча пропускает.
        </Text>
        <Text>
          <strong>Для переменных</strong> есть другие флаги: <strong>!default</strong> (значение по
          умолчанию, которое можно переопределить) и <strong>!global</strong> (глобальная
          переменная).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`.button {
   @extend .not-exists !optional;   // без ошибки
   color: red;
}`}</CodeBlock>
        <CodeBlock lang="css">{`.button { color: red; }`}</CodeBlock>
        <CodeBlock lang="scss">{`$size: 10px !default;       // это для переменных`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassOptional: ArticleData = {
  id: "sass-optional",
  title: "Что делает !optional",
  links: [
    readAbout(
      "!optional",
      "https://sass-lang.com/documentation/at-rules/extend/#extending-across-media-queries",
    ),
  ],
  Body,
};
