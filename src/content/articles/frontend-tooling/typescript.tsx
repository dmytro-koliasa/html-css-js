import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>TypeScript (TS)</strong> это{" "}
          <strong>надмножество JavaScript от Microsoft со статической типизацией</strong>. Любой
          корректный JavaScript уже валидный TypeScript.
        </Text>
        <Text>
          <strong>Как работает:</strong> компилятор <strong>tsc</strong>{" "}
          <strong>проверяет типы</strong> и <strong>превращает код в обычный JavaScript</strong>,
          типы при этом удаляются.
        </Text>
        <Text>
          <strong>Отличие от JS:</strong> <strong>типы</strong> (number, string, интерфейсы),{" "}
          <strong>ошибки на этапе сборки</strong>, лучшие подсказки в редакторе, удобнее
          поддерживать большие проекты. Но <strong>нужна сборка</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="ts">{`function area(width: number, height: number): number {
   return width * height;
}

area(2, "3");`}</CodeBlock>
        <CodeBlock lang="text">{`$ npx tsc --noEmit a.ts
a.ts(2,9): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingTypescript: ArticleData = {
  id: "typescript",
  title: "TypeScript и его отличие от JavaScript",
  links: [readAbout("TypeScript", "https://www.typescriptlang.org/docs/")],
  Body,
};
