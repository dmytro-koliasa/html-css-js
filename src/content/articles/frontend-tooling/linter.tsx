import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Линтер</strong> это программа, которая{" "}
          <strong>анализирует код без запуска</strong> (статический анализ) и находит ошибки,
          подозрительные конструкции и нарушения стиля.
        </Text>
        <Text>
          <strong>Что делает:</strong> ловит <strong>ошибки</strong> (необъявленные переменные,
          неиспользуемый код, недостижимые ветки), следит за <strong>единым стилем</strong>,
          предупреждает об <strong>устаревших и опасных приёмах</strong>, многие замечания{" "}
          <strong>исправляет автоматически</strong> (--fix).
        </Text>
        <Text>
          <strong>Зачем:</strong> найти проблемы <strong>до запуска и ревью</strong>, договориться о
          стиле, избежать споров на ревью.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const unused = 1;               // no-unused-vars
if (x = 2) {}                   // no-cond-assign`}</CodeBlock>
        <CodeBlock lang="bash">{`npx eslint src
npx eslint src --fix`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingLinter: ArticleData = {
  id: "linter",
  title: "Что такое линтер",
  links: [readAbout("ESLint", "https://eslint.org/docs/latest/use/getting-started")],
  Body,
};
