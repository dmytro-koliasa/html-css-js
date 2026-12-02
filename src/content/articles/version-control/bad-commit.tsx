import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Плохой коммит:</strong> <strong>смешивает несвязанные изменения</strong>, слишком
          большой, <strong>ломает сборку</strong>, содержит <strong>отладочный код</strong>, с
          сообщением вроде «fix» или «asdf», а также <strong>секреты</strong> (пароли, ключи).
        </Text>
        <Text>
          <strong>Хороший:</strong> <strong>одно логическое изменение</strong>, понятное сообщение
          (что и зачем), проект после него собирается.
        </Text>
        <Text>
          <strong>Что коммитить:</strong> исходный код, конфигурацию, тесты, документацию, файл
          блокировки зависимостей (<strong>package-lock.json</strong>).
        </Text>
        <Text>
          <strong>Что не коммитить:</strong> <strong>секреты и .env</strong>,{" "}
          <strong>node_modules</strong>, собранные файлы (dist, out), логи, файлы редактора и ОС,
          большие бинарные файлы.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`плохо:  git commit -m "fix"
хорошо: git commit -m "Fix cart total when discount is applied"`}</CodeBlock>
        <CodeBlock lang="text">{`node_modules/
dist/
.env
*.log`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlBadCommit: ArticleData = {
  id: "bad-commit",
  title: "Плохой коммит и что коммитить",
  links: [
    readAbout(
      "рекомендации по коммитам",
      "https://git-scm.com/book/ru/v2/Распределённый-Git-Участие-в-проекте",
    ),
  ],
  Body,
};
