import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>git stash</strong> <strong>временно убирает незакоммиченные изменения</strong> и
          возвращает рабочую папку к чистому состоянию. Нужно, когда{" "}
          <strong>надо срочно переключиться на другую ветку</strong>, а коммитить незаконченную
          работу не хочется.
        </Text>
        <Text>
          <strong>Вернуть:</strong> <strong>git stash pop</strong> (достать и удалить из списка) или{" "}
          <strong>git stash apply</strong> (достать и оставить). <strong>Посмотреть список:</strong>{" "}
          git stash list.
        </Text>
        <Text>
          <strong>Новые файлы</strong> по умолчанию не откладываются: для них <strong>-u</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`$ git stash
$ git status --short           (пусто: рабочая папка чистая)
$ git stash list
stash@{0}: WIP on main: e81f05b first
$ git stash pop
$ git status --short
 M a.txt`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlGitStash: ArticleData = {
  id: "git-stash",
  title: "git stash",
  links: [
    readAbout("stash", "https://git-scm.com/book/ru/v2/Инструменты-Git-Припрятывание-и-очистка"),
  ],
  Body,
};
