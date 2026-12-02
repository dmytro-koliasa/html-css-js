import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>git-flow</strong> это <strong>модель ветвления</strong>, описанная Винсентом
          Дрисеном: набор правил, какие ветки заводить и как их сливать.
        </Text>
        <Text>
          <strong>Ветки:</strong> <strong>main</strong> (стабильные релизы, каждая версия с тегом),{" "}
          <strong>develop</strong> (интеграция следующего релиза), <strong>feature/</strong>* (новые
          функции от develop и обратно), <strong>release/</strong>* (подготовка релиза, только
          исправления), <strong>hotfix/</strong>* (срочные правки продакшена от main, затем в main и
          develop).
        </Text>
        <Text>
          <strong>Подходит</strong> проектам с редкими версионными релизами.{" "}
          <strong>Для веб-сервисов с постоянной доставкой</strong> часто лучше проще:{" "}
          <strong>GitHub Flow</strong> (main и короткие ветки с pull request) или{" "}
          <strong>trunk-based</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`git switch -c feature/login develop
# ...работа и коммиты...
git switch develop
git merge --no-ff feature/login

git switch -c release/1.2.0 develop
git switch main && git merge --no-ff release/1.2.0 && git tag v1.2.0`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlGitFlow: ArticleData = {
  id: "git-flow",
  title: "git-flow",
  links: [
    readAbout("модель ветвления", "https://nvie.com/posts/a-successful-git-branching-model/"),
    readAbout("GitHub Flow", "https://docs.github.com/en/get-started/using-github/github-flow"),
  ],
  Body,
};
