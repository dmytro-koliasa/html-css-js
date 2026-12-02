import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>git add</strong> добавляет изменения в <strong>индекс</strong> (то, что попадёт в
          следующий коммит). <strong>git commit</strong> сохраняет индекс как{" "}
          <strong>коммит</strong> в локальной истории.
        </Text>
        <Text>
          <strong>git pull</strong> забирает изменения с сервера и <strong>вливает</strong> их в
          текущую ветку (fetch и merge). <strong>git push</strong> отправляет локальные коммиты на
          сервер.
        </Text>
        <Text>
          <strong>git stash</strong> откладывает незакоммиченные изменения в сторону.{" "}
          <strong>git cherry-pick</strong> переносит <strong>один выбранный коммит</strong> в
          текущую ветку.
        </Text>
        <Text>
          <strong>.gitignore</strong> это не команда, а <strong>файл со списком путей</strong>,
          которые Git игнорирует.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`git add src/app.js
git commit -m "Add login form"
git pull
git push

git stash
git cherry-pick 3f2a9c1`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlGitCommands: ArticleData = {
  id: "git-commands",
  title: "Основные команды Git",
  links: [readAbout("команды Git", "https://git-scm.com/docs")],
  Body,
};
