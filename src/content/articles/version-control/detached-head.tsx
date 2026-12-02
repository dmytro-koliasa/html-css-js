import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>HEAD</strong> обычно указывает на <strong>ветку</strong>, а ветка на последний
          коммит. <strong>Detached HEAD</strong> означает, что HEAD указывает{" "}
          <strong>прямо на коммит</strong>, а не на ветку. Так бывает, если перейти на{" "}
          <strong>конкретный коммит, тег или удалённую ветку</strong>.
        </Text>
        <Text>
          <strong>Опасность:</strong> новые коммиты <strong>не принадлежат ни одной ветке</strong>,
          и после переключения их легко потерять.
        </Text>
        <Text>
          <strong>Что делать:</strong> если нужно сохранить работу, <strong>создать ветку</strong>{" "}
          (git switch -c имя). Если нет, просто вернуться на ветку.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`$ git checkout e81f05b
$ git status
HEAD detached at e81f05b

$ git switch -c experiment      (сохранить работу в новой ветке)
$ git switch main               (вернуться)`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlDetachedHead: ArticleData = {
  id: "detached-head",
  title: "Detached HEAD",
  links: [readAbout("HEAD", "https://git-scm.com/docs/git-checkout#_detached_head")],
  Body,
};
