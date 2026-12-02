import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Ошибки:</strong> неверные значения и цвета, <strong>неизвестные свойства</strong>,
          дубли свойств и селекторов, пустые блоки, неверный порядок селекторов по специфичности,
          неизвестные псевдоклассы.
        </Text>
        <Text>
          <strong>Стиль и договорённости:</strong> регистр, отступы,{" "}
          <strong>порядок свойств</strong>, формат цветов и единиц, запрет{" "}
          <strong>!important</strong> и <strong>#id</strong>-селекторов, ограничение{" "}
          <strong>вложенности</strong> в Sass, имена классов по шаблону (например, БЭМ).
        </Text>
        <Text>
          <strong>Современные задачи:</strong> запрет устаревших свойств, проверка совместимости с
          браузерами через плагины.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{
   "extends": "stylelint-config-standard-scss",
   "rules": {
      "selector-max-id": 0,
      "declaration-no-important": true,
      "max-nesting-depth": 3,
      "selector-class-pattern": "^[a-z][a-z0-9]*(__[a-z0-9]+)?(_[a-z0-9]+)*$"
   }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingStyleLinting: ArticleData = {
  id: "style-linting",
  title: "Что проверять в стилях",
  links: [readAbout("stylelint", "https://stylelint.io/user-guide/rules")],
  Body,
};
