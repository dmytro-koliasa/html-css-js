import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>EOL (конец строки):</strong> в Windows это <strong>CRLF</strong> (\r\n), в Linux и
          macOS <strong>LF</strong> (\n). Если в команде разные системы, файлы{" "}
          <strong>меняются целиком</strong> из-за невидимых символов, и diff становится бесполезным,
          а скрипты могут сломаться.
        </Text>
        <Text>
          <strong>Как решает Git:</strong> <strong>core.autocrlf</strong> (<strong>true</strong> в
          Windows: при коммите приводит к LF, а при выгрузке возвращает CRLF; <strong>input</strong>{" "}
          в Linux и macOS: только при коммите) или <strong>лучше .gitattributes</strong> (
          <strong>* text=auto</strong>), который работает одинаково для всех.
        </Text>
        <Text>
          <strong>Пустая строка в конце файла (EOF):</strong> принято, чтобы файл{" "}
          <strong>заканчивался переводом строки</strong>. Без него Git показывает в diff{" "}
          <strong>\ No newline at end of file</strong>, а добавление строки меняет и последнюю
          строку.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`git config --global core.autocrlf true     # Windows
git config --global core.autocrlf input    # Linux и macOS`}</CodeBlock>
        <CodeBlock lang="text">{`* text=auto
*.sh text eol=lf`}</CodeBlock>
        <CodeBlock lang="diff">{`-no newline
\\ No newline at end of file
+no newline!
\\ No newline at end of file`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlGitEolEof: ArticleData = {
  id: "git-eol-eof",
  title: "Окончания строк и конец файла",
  links: [
    readAbout("окончания строк", "https://git-scm.com/book/ru/v2/Настройка-Git-Конфигурация-Git"),
    readAbout("gitattributes", "https://git-scm.com/docs/gitattributes"),
  ],
  Body,
};
