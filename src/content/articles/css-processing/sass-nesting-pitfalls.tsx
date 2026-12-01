import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Рост специфичности:</strong> каждый уровень добавляет селектор, и перебить такие
          стили трудно.
        </Text>
        <Text>
          <strong>Раздутый CSS:</strong> глубокая вложенность превращается в длинные селекторы.
        </Text>
        <Text>
          <strong>Привязка к разметке:</strong> стили ломаются при смене структуры HTML.
        </Text>
        <Text>
          <strong>Поиск по коду:</strong> имя, собранное через &amp;__title, нельзя найти поиском по
          проекту.
        </Text>
        <Text>
          <strong>Совет:</strong> не глубже <strong>трёх уровней</strong>, а для БЭМ хватает одного.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`// плохо
.page {
   .content {
      .list {
         li a { color: red; }
      }
   }
}`}</CodeBlock>
        <CodeBlock lang="css">{`.page .content .list li a { color: red; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassNestingPitfalls: ArticleData = {
  id: "sass-nesting-pitfalls",
  title: "Проблемы вложенности",
  links: [readAbout("вложенность", "https://sass-lang.com/documentation/style-rules/#nesting")],
  Body,
};
