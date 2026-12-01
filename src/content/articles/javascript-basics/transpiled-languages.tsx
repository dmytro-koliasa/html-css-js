import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Примеры:</strong> TypeScript, Babel с новым синтаксисом, Dart, Elm.
        </Text>
        <Text>
          <strong>Плюсы:</strong> <strong>статическая проверка типов</strong> и подсказки в
          редакторе, ранние ошибки, <strong>современный синтаксис</strong> для старых браузеров,
          удобнее поддерживать большие проекты.
        </Text>
        <Text>
          <strong>Минусы:</strong> <strong>нужна сборка</strong>, отладка идёт через source maps,
          лишний слой и зависимости, порог вхождения, итоговый код не тот, что вы писали.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="ts">{`function area(width: number, height: number): number {
   return width * height;
}

area(2, "3"); // ошибка компиляции, а не в браузере`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsTranspiledLanguages: ArticleData = {
  id: "transpiled-languages",
  title: "Языки, компилируемые в JavaScript",
  links: [
    readAbout("TypeScript", "https://www.typescriptlang.org/"),
    readAbout("Babel", "https://babeljs.io/"),
  ],
  Body,
};
