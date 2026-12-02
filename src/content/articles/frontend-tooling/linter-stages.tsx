import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>С самого начала проекта:</strong> подключать линтер и форматтер сразу, дешевле,
          чем наводить порядок в большой кодовой базе. В существующем проекте включают{" "}
          <strong>постепенно</strong>: сначала только важные правила, остальное как предупреждения.
        </Text>
        <Text>
          <strong>Три уровня:</strong> <strong>редактор</strong> (мгновенная подсветка),{" "}
          <strong>pre-commit</strong> (проверка изменённых файлов перед коммитом),{" "}
          <strong>CI</strong> (полная проверка, которая блокирует слияние).
        </Text>
        <Text>
          <strong>Принцип:</strong> чем раньше обнаружена проблема, тем она дешевле.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`редактор     подсветка при вводе
pre-commit   проверка только изменённых файлов
CI           полная проверка, красный статус блокирует merge`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingLinterStages: ArticleData = {
  id: "linter-stages",
  title: "На каком этапе подключать линтер",
  links: [readAbout("ESLint", "https://eslint.org/docs/latest/use/integrations")],
  Body,
};
