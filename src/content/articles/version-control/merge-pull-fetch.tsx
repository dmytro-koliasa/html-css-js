import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>git fetch</strong> <strong>скачивает</strong> новые коммиты с сервера в{" "}
          <strong>удалённые ветки</strong> (origin/main),{" "}
          <strong>не меняя вашу рабочую ветку</strong>. Безопасная операция.
        </Text>
        <Text>
          <strong>git merge</strong> <strong>вливает</strong> одну ветку в текущую и создаёт коммит
          слияния (или просто перемещает указатель).
        </Text>
        <Text>
          <strong>git pull</strong> это <strong>fetch и сразу merge</strong> (или rebase, если
          указать <strong>--rebase</strong>).
        </Text>
        <Text>
          <strong>Практика:</strong> сначала fetch и посмотреть, что пришло, затем merge или rebase.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`git fetch                          # только скачать
git log HEAD..origin/main --oneline   # что нового на сервере
git merge origin/main              # влить

git pull                           # то же двумя шагами сразу
git pull --rebase`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlMergePullFetch: ArticleData = {
  id: "merge-pull-fetch",
  title: "merge, pull и fetch",
  links: [
    readAbout(
      "fetch и pull",
      "https://git-scm.com/book/ru/v2/Основы-Git-Работа-с-удалёнными-репозиториями",
    ),
  ],
  Body,
};
