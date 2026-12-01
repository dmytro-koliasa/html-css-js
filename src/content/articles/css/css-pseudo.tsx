import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Псевдокласс</strong> (одно двоеточие) выбирает{" "}
          <strong>весь элемент в определённом состоянии</strong> или положении: :hover, :focus,
          :checked, :first-child.
        </Text>
        <Text>
          <strong>Псевдоэлемент</strong> (два двоеточия) выбирает <strong>часть элемента</strong>{" "}
          или создаёт виртуальный элемент: ::before, ::after, ::first-line, ::placeholder.
        </Text>
        <Text>
          Для ::before и ::after нужно свойство <strong>content</strong>, иначе они не появятся.
        </Text>
        <Text>
          Одно двоеточие у ::before, ::after, ::first-line и ::first-letter браузеры понимают для
          совместимости.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`input:focus {
   outline: 2px solid blue;
}

.required::after {
   content: " *";
   color: red;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssPseudo: ArticleData = {
  id: "css-pseudo",
  title: "Псевдокласс и псевдоэлемент",
  links: [
    readAbout("псевдоклассы", "https://developer.mozilla.org/ru/docs/Web/CSS/Pseudo-classes"),
    readAbout("псевдоэлементы", "https://developer.mozilla.org/ru/docs/Web/CSS/Pseudo-elements"),
  ],
  Body,
};
