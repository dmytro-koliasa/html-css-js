import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Селекторы пространств имён</strong> различают элементы с одинаковыми именами из
          разных XML-языков, например <strong>a в HTML и a в SVG</strong>.
        </Text>
        <Text>
          Префикс объявляется правилом <strong>@namespace</strong>, а в селекторе отделяется{" "}
          <strong>вертикальной чертой</strong>: svg|a.
        </Text>
        <Text>
          @namespace должен стоять после @charset и @import и{" "}
          <strong>до всех остальных правил</strong>.
        </Text>
        <Text>
          Обычному селектору a без объявленного пространства по умолчанию подходят оба элемента.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`@namespace svg url("http://www.w3.org/2000/svg");

a {
   color: blue;       /* все ссылки */
}

svg|a {
   fill: green;       /* только ссылки внутри SVG */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssNamespace: ArticleData = {
  id: "css-namespace",
  title: "Селекторы пространств имён",
  links: [readAbout("@namespace", "https://developer.mozilla.org/ru/docs/Web/CSS/@namespace")],
  Body,
};
