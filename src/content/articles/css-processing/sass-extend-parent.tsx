import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>@extend</strong> принимает <strong>простой селектор</strong>: класс, тег,
          placeholder. Родительский &amp; в нём <strong>использовать нельзя</strong>.
        </Text>
        <Text>
          Но он работает <strong>внутри вложенных правил</strong>: расширять можно и то, что
          получилось из &amp;. Нужно писать <strong>итоговое имя</strong>.
        </Text>
        <Text>
          Составные и сложные селекторы (.a.b, .a .b) <strong>расширять нельзя</strong>. Если
          расширяемый класс стоит внутри сложного селектора, Sass подставит расширение и туда.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`.btn {
   &--primary { color: blue; }
}

.cta {
   @extend .btn--primary;     // нужно писать итоговое имя
}`}</CodeBlock>
        <CodeBlock lang="css">{`.btn--primary, .cta { color: blue; }`}</CodeBlock>
        <CodeBlock lang="scss">{`.nav .link { color: red; }
.footer-link { @extend .link; }`}</CodeBlock>
        <CodeBlock lang="css">{`.nav .link, .nav .footer-link { color: red; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassExtendParent: ArticleData = {
  id: "sass-extend-parent",
  title: "extend и родительский селектор",
  links: [readAbout("@extend", "https://sass-lang.com/documentation/at-rules/extend/")],
  Body,
};
