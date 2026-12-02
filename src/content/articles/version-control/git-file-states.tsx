import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Untracked</strong> (не отслеживается): новый файл, Git о нём ещё не знает.{" "}
          <strong>Modified</strong>: отслеживаемый файл изменён, но не добавлен.
        </Text>
        <Text>
          <strong>Staged</strong> (в индексе): изменение добавлено через <strong>git add</strong> и
          войдёт в следующий коммит. <strong>Committed</strong>: изменение сохранено в истории.
        </Text>
        <Text>
          <strong>Путь:</strong> рабочая папка, индекс, репозиторий.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`$ git status --short
?? a.txt          untracked
A  a.txt          staged (новый файл в индексе)
 M a.txt          изменён, но не в индексе
M  a.txt          изменение в индексе`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlGitFileStates: ArticleData = {
  id: "git-file-states",
  title: "Статусы файлов",
  links: [
    readAbout(
      "запись изменений",
      "https://git-scm.com/book/ru/v2/Основы-Git-Запись-изменений-в-репозиторий",
    ),
  ],
  Body,
};
