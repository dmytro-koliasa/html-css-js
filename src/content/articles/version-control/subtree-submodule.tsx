import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Submodule</strong> хранит в вашем репозитории{" "}
          <strong>ссылку на конкретный коммит другого репозитория</strong>. Код лежит отдельно, при
          клонировании надо дополнительно <strong>инициализировать</strong> подмодули (git clone
          --recurse-submodules). Чётко разделяет проекты, но неудобен в работе.
        </Text>
        <Text>
          <strong>Subtree</strong>{" "}
          <strong>копирует содержимое другого репозитория внутрь вашего</strong> как обычные файлы с
          общей историей. Не нужны дополнительные команды при клонировании, проще для остальных, но
          история становится больше, а обновления делают через специальные команды.
        </Text>
        <Text>
          <strong>Выбор:</strong> submodule, когда нужна независимая версия и явная связь, subtree,
          когда хочется простоты для команды.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`# submodule
git submodule add https://github.com/team/lib.git libs/lib
git clone --recurse-submodules https://github.com/team/app.git

# subtree
git subtree add --prefix=libs/lib https://github.com/team/lib.git main --squash
git subtree pull --prefix=libs/lib https://github.com/team/lib.git main --squash`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlSubtreeSubmodule: ArticleData = {
  id: "subtree-submodule",
  title: "git subtree и submodule",
  links: [
    readAbout("подмодули", "https://git-scm.com/book/ru/v2/Инструменты-Git-Подмодули"),
    readAbout("subtree", "https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging"),
  ],
  Body,
};
