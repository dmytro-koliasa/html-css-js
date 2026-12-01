import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Настоящей изоляции в CSS БЭМ не даёт:{" "}
          <strong>инкапсуляция достигается соглашениями</strong>.
        </Text>
        <Text>
          <strong>Уникальные имена</strong> с названием блока не дают стилям пересечься.
        </Text>
        <Text>
          <strong>Селекторы по одному классу</strong>, без тегов и id, держат специфичность низкой и
          одинаковой.
        </Text>
        <Text>
          Один блок <strong>не переопределяет внутренности другого</strong>: для этого используют
          модификатор или микс.
        </Text>
        <Text>
          Всё о блоке (стили, скрипт, картинки) лежит <strong>в его папке</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`blocks/
   button/
      button.css
      button.js
      button_theme_dark.css`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssBemEncapsulation: ArticleData = {
  id: "bem-encapsulation",
  title: "БЭМ: инкапсуляция",
  links: [readAbout("CSS в БЭМ", "https://ru.bem.info/methodology/css/")],
  Body,
};
