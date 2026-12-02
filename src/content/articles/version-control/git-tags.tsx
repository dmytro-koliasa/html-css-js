import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Тег</strong> это <strong>постоянное имя для конкретного коммита</strong>, обычно
          для <strong>версии релиза</strong> (v1.0.0). В отличие от ветки, он не движется.
        </Text>
        <Text>
          <strong>Виды:</strong> <strong>легковесный</strong> (просто указатель) и{" "}
          <strong>аннотированный</strong> (<strong>-a</strong>: хранит автора, дату и сообщение, его
          рекомендуют для релизов).
        </Text>
        <Text>
          <strong>Зачем:</strong> найти, какой код ушёл в релиз, вернуться к версии, собрать релиз
          по тегу, на тегах основаны версии пакетов.
        </Text>
        <Text>
          <strong>Теги на сервер</strong> отправляют отдельно.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`git tag v1.0.0
git tag -a v1.1.0 -m "Release 1.1.0"
git tag
git push origin v1.1.0
git push --tags`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlGitTags: ArticleData = {
  id: "git-tags",
  title: "Теги",
  links: [readAbout("теги", "https://git-scm.com/book/ru/v2/Основы-Git-Работа-с-тегами")],
  Body,
};
