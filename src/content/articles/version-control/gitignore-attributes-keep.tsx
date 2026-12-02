import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>.gitignore</strong> это файл со списком{" "}
          <strong>путей, которые Git не отслеживает</strong>: зависимости, сборка, секреты, файлы
          редактора.
        </Text>
        <Text>
          <strong>.gitattributes</strong> задаёт <strong>настройки для путей</strong>:{" "}
          <strong>окончания строк</strong> (text, eol), <strong>бинарные файлы</strong>,{" "}
          <strong>стратегии слияния</strong>, <strong>LFS</strong>, как показывать diff.
        </Text>
        <Text>
          <strong>.gitkeep</strong> это <strong>не возможность Git</strong>, а{" "}
          <strong>соглашение</strong>: Git не хранит пустые папки, поэтому в нужную папку кладут
          пустой файл с таким именем, чтобы она попала в репозиторий.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`node_modules/
dist/
.env`}</CodeBlock>
        <CodeBlock lang="text">{`* text=auto
*.sh text eol=lf
*.png binary`}</CodeBlock>
        <CodeBlock lang="bash">{`mkdir uploads
touch uploads/.gitkeep`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlGitignoreAttributesKeep: ArticleData = {
  id: "gitignore-attributes-keep",
  title: ".gitignore, .gitattributes и .gitkeep",
  links: [
    readAbout("gitignore", "https://git-scm.com/docs/gitignore"),
    readAbout("gitattributes", "https://git-scm.com/docs/gitattributes"),
  ],
  Body,
};
