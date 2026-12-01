import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>@at-root</strong> выносит вложенные правила <strong>в корень документа</strong>, а
          не добавляет к родителю.
        </Text>
        <Text>
          <strong>Зачем:</strong> при вложенности и БЭМ, чтобы получить селектор без родительской
          цепочки, и чтобы выйти из @media или @supports (параметры with и without).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`.card {
   color: red;

   @at-root .tag {
      color: blue;
   }

   @at-root #{&}__title {
      color: green;
   }
}`}</CodeBlock>
        <CodeBlock lang="css">{`.card { color: red; }
.tag { color: blue; }
.card__title { color: green; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassAtRoot: ArticleData = {
  id: "sass-at-root",
  title: "@at-root",
  links: [readAbout("@at-root", "https://sass-lang.com/documentation/at-rules/at-root/")],
  Body,
};
