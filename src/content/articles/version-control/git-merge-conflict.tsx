import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Конфликт</strong> возникает, когда{" "}
          <strong>обе ветки изменили одно и то же место</strong>, и Git не знает, какой вариант
          выбрать. Слияние останавливается, а в файлах появляются <strong>маркеры конфликта</strong>
          .
        </Text>
        <Text>
          <strong>Что делать:</strong> открыть файлы, <strong>выбрать нужный код</strong> и убрать
          маркеры, затем <strong>git add</strong> и <strong>git commit</strong>.
        </Text>
        <Text>
          <strong>Отменить слияние:</strong> <strong>git merge --abort</strong>, потом можно{" "}
          <strong>повторить слияние</strong> командой git merge.
        </Text>
        <Text>
          <strong>Помогает:</strong> <strong>git status</strong> (список файлов),{" "}
          <strong>git mergetool</strong>, <strong>git diff --name-only --diff-filter=U</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`$ git merge feature
CONFLICT (add/add): Merge conflict in c.txt
Automatic merge failed; fix conflicts and then commit the result.

$ cat c.txt
<<<<<<< HEAD
main line
=======
feature line
>>>>>>> feature`}</CodeBlock>
        <CodeBlock lang="bash">{`git merge --abort                 # отменить и начать заново

# или решить: отредактировать файл, затем
git add c.txt
git commit`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlGitMergeConflict: ArticleData = {
  id: "git-merge-conflict",
  title: "Конфликт слияния",
  links: [
    readAbout(
      "слияние и конфликты",
      "https://git-scm.com/book/ru/v2/Ветвление-в-Git-Основы-ветвления-и-слияния",
    ),
  ],
  Body,
};
