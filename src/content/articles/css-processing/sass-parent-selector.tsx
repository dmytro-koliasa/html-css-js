import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>&amp;</strong> означает <strong>родительский селектор</strong> на месте
          использования.
        </Text>
        <Text>
          <strong>Суффикс:</strong> &amp;__title и &amp;-active присоединяются к родителю, на этом
          строится БЭМ.
        </Text>
        <Text>
          <strong>Условия:</strong> .dark &amp; ставит родителя внутрь другого селектора.
        </Text>
        <Text>
          <strong>Списки:</strong> если родителей несколько, получаются{" "}
          <strong>все комбинации</strong>.
        </Text>
        <Text>
          <strong>С @extend</strong> родительский селектор нельзя использовать внутри самого
          @extend. Расширять нужно по имени класса или placeholder.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`.card {
   &__title { font-weight: bold; }
   &:hover { box-shadow: 0 0 4px gray; }
   .dark & { background: black; }
}

.a, .b {
   & + & { margin-top: 8px; }
}`}</CodeBlock>
        <CodeBlock lang="css">{`.card__title { font-weight: bold; }
.card:hover { box-shadow: 0 0 4px gray; }
.dark .card { background: black; }
.a + .a, .a + .b, .b + .a, .b + .b { margin-top: 8px; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassParentSelector: ArticleData = {
  id: "sass-parent-selector",
  title: "Родительский селектор &",
  links: [
    readAbout(
      "родительский селектор",
      "https://sass-lang.com/documentation/style-rules/parent-selector/",
    ),
  ],
  Body,
};
