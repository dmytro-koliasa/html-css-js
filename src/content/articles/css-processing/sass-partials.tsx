import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Partial</strong> (частичный файл) начинается с <strong>подчёркивания</strong>:
          _variables.scss. Он <strong>не компилируется в отдельный CSS</strong>, а только
          подключается другими.
        </Text>
        <Text>
          <strong>Обычный (standalone) файл</strong> без подчёркивания: компилятор выдаёт для него{" "}
          <strong>свой .css</strong>.
        </Text>
        <Text>
          В @use partial указывают <strong>без подчёркивания</strong> и расширения.
        </Text>
        <Text>
          Так делят код на части: переменные, миксины, компоненты, и собирают одним главным файлом.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`styles/
   _variables.scss    ← partial, отдельного CSS нет
   _buttons.scss      ← partial
   main.scss          ← даст main.css`}</CodeBlock>
        <CodeBlock lang="scss">{`// main.scss
@use "variables";
@use "buttons";`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassPartials: ArticleData = {
  id: "sass-partials",
  title: "Partials и обычные файлы",
  links: [readAbout("partials", "https://sass-lang.com/documentation/at-rules/use/#partials")],
  Body,
};
