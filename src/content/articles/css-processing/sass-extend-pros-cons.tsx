import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Плюсы:</strong> меньше повторов в CSS, связанные стили собираются в один список
          селекторов, не нужно добавлять классы в разметку.
        </Text>
        <Text>
          <strong>Минусы:</strong> трудно предсказать результат, селекторы выстраиваются{" "}
          <strong>по месту исходного правила</strong>, а не по месту @extend, и расширение{" "}
          <strong>попадает во все правила</strong>, где встречается исходный селектор. В @media
          нельзя расширять селектор вне @media. Расширять можно только{" "}
          <strong>простой селектор</strong>.
        </Text>
        <Text>
          <strong>Placeholder</strong> (%name) это селектор, который{" "}
          <strong>сам не попадает в CSS</strong>, а существует только для @extend.
        </Text>
        <Text>
          <strong>Порядок:</strong> результат стоит там, где определено исходное правило. Из-за
          этого каскад меняется неожиданно.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`.a { color: red; }
.b { @extend .a; }       // .a, .b { color: red; }
.a { color: blue; }      // перебивает общую часть и у .b`}</CodeBlock>
        <CodeBlock lang="scss">{`%reset-list { margin: 0; padding: 0; list-style: none; }

.menu { @extend %reset-list; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassExtendProsCons: ArticleData = {
  id: "sass-extend-pros-cons",
  title: "Плюсы и минусы extend",
  links: [readAbout("@extend", "https://sass-lang.com/documentation/at-rules/extend/")],
  Body,
};
