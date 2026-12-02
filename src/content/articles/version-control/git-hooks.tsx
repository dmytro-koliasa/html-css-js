import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Хуки (hooks)</strong> это{" "}
          <strong>скрипты, которые Git запускает при определённых событиях</strong>: перед коммитом
          (<strong>pre-commit</strong>), при проверке сообщения (<strong>commit-msg</strong>), перед
          отправкой (<strong>pre-push</strong>).
        </Text>
        <Text>
          <strong>Зачем:</strong> запускать линтеры, форматирование и тесты, проверять сообщения, не
          пропускать плохой код.
        </Text>
        <Text>
          <strong>Как установить:</strong> положить исполняемый файл с именем хука в{" "}
          <strong>.git/hooks</strong>, либо хранить хуки в репозитории и указать{" "}
          <strong>git config core.hooksPath</strong>. Часто используют <strong>Husky</strong>.
        </Text>
        <Text>
          <strong>Как пропустить:</strong> <strong>git commit --no-verify</strong> (и git push
          --no-verify). Если хук завершается с ошибкой, <strong>коммит отменяется</strong>.
        </Text>
        <Text>
          <strong>Обратите внимание:</strong> хуки не передаются клонированием репозитория сами по
          себе.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`# .githooks/pre-commit
#!/bin/sh
npm run lint || exit 1`}</CodeBlock>
        <CodeBlock lang="bash">{`git config core.hooksPath .githooks
git commit -m "WIP" --no-verify      # пропустить проверки`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlGitHooks: ArticleData = {
  id: "git-hooks",
  title: "Хуки Git",
  links: [readAbout("хуки", "https://git-scm.com/book/ru/v2/Настройка-Git-Хуки-в-Git")],
  Body,
};
