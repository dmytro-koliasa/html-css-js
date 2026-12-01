import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>БЭМ-дерево</strong> это структура страницы, описанная{" "}
          <strong>только блоками, элементами и модификаторами</strong>, без тегов.
        </Text>
        <Text>
          <strong>Уровень переопределения</strong> это папка с набором блоков. Следующий уровень{" "}
          <strong>дополняет или меняет</strong> блоки предыдущего, не трогая его код.
        </Text>
        <Text>
          <strong>Применение:</strong> библиотека, затем стили проекта; или common, затем desktop и
          mobile.
        </Text>
        <Text>При сборке файлы блока объединяются по порядку уровней.</Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`header
   logo
   header__menu
      menu__item menu__item_active

common.blocks/button/button.css    ← общий вид
desktop.blocks/button/button.css   ← добавки для десктопа`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssBemTreeLevels: ArticleData = {
  id: "bem-tree-levels",
  title: "БЭМ-дерево и уровни переопределения",
  links: [
    readAbout("БЭМ-дерево", "https://ru.bem.info/methodology/key-concepts/"),
    readAbout("уровни переопределения", "https://ru.bem.info/methodology/redefinition-levels/"),
  ],
  Body,
};
