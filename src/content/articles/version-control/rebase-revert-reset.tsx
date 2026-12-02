import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>rebase</strong> <strong>переносит коммиты ветки на новое основание</strong>,
          переписывая их. История становится линейной. Нельзя перебазировать то, что уже
          опубликовано и используется другими.
        </Text>
        <Text>
          <strong>revert</strong> <strong>создаёт новый коммит, отменяющий изменения</strong>{" "}
          выбранного. История не переписывается, поэтому безопасно для общих веток.
        </Text>
        <Text>
          <strong>reset</strong> <strong>двигает ветку на другой коммит</strong>.{" "}
          <strong>--soft</strong> оставляет изменения в индексе, <strong>--mixed</strong> (по
          умолчанию) в рабочей папке, <strong>--hard</strong> <strong>удаляет</strong> их. Меняет
          историю, поэтому для опубликованных коммитов опасно.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`git rebase main                 # перенести текущую ветку на свежий main

git revert 8feb5c5              # новый коммит, отменяющий 8feb5c5

git reset --soft HEAD~1         # отменить коммит, изменения остаются в индексе
git reset --hard HEAD           # убрать все незакоммиченные изменения`}</CodeBlock>
        <CodeBlock lang="text">{`$ git reset --soft HEAD~1
$ git status --short
M  a.txt`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlRebaseRevertReset: ArticleData = {
  id: "rebase-revert-reset",
  title: "rebase, revert и reset",
  links: [
    readAbout("reset", "https://git-scm.com/book/ru/v2/Инструменты-Git-Раскрытие-тайн-reset"),
    readAbout("rebase", "https://git-scm.com/book/ru/v2/Ветвление-в-Git-Перебазирование"),
  ],
  Body,
};
