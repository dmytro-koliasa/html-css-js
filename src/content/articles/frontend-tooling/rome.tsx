import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Rome</strong> (romejs) это{" "}
          <strong>попытка собрать один инструмент вместо многих</strong>: форматирование, линтер и
          сборка в одной быстрой программе (написан на Rust).
        </Text>
        <Text>
          <strong>Отличие от остальных:</strong> вместо цепочки Prettier, ESLint, Babel, webpack{" "}
          <strong>один инструмент с единой настройкой</strong>.
        </Text>
        <Text>
          <strong>Статус:</strong> <strong>репозиторий Rome в архиве с августа 2023 года</strong>.
          Проект продолжает <strong>Biome</strong>, который описывает себя как сообщество-преемник
          Rome (форматирование, линтинг и другое).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`npx @biomejs/biome format --write .
npx @biomejs/biome lint .`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingRome: ArticleData = {
  id: "rome",
  title: "Rome",
  links: [readAbout("Biome", "https://biomejs.dev/")],
  Body,
};
