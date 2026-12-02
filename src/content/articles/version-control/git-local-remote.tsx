import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Local</strong> это репозиторий <strong>на вашем компьютере</strong> с полной
          историей. В нём можно работать без сети.
        </Text>
        <Text>
          <strong>Remote</strong> это репозиторий <strong>на другом сервере</strong> (GitHub,
          GitLab), который служит <strong>точкой обмена</strong>. Его имя по умолчанию{" "}
          <strong>origin</strong>.
        </Text>
        <Text>
          <strong>Зачем несколько remote:</strong> общий репозиторий команды и свой{" "}
          <strong>форк</strong>, зеркала, резервные копии, развёртывание на сервер.
        </Text>
        <Text>
          <strong>Ветки удалённых репозиториев</strong> (origin/main) это{" "}
          <strong>локальные копии состояния</strong>, которые обновляет git fetch.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`git remote -v
git remote add upstream https://github.com/team/project.git
git fetch upstream
git push origin main`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlGitLocalRemote: ArticleData = {
  id: "git-local-remote",
  title: "Локальный и удалённый репозиторий",
  links: [
    readAbout(
      "работа с удалёнными репозиториями",
      "https://git-scm.com/book/ru/v2/Основы-Git-Работа-с-удалёнными-репозиториями",
    ),
  ],
  Body,
};
