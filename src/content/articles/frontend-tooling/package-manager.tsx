import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Пакет</strong> это <strong>готовый кусок кода</strong> (библиотека, инструмент) с
          описанием: имя, версия, зависимости.
        </Text>
        <Text>
          <strong>Менеджер пакетов</strong> это инструмент, который{" "}
          <strong>ставит, обновляет и удаляет пакеты</strong> и их <strong>зависимости</strong>,
          следит за версиями и запускает скрипты.
        </Text>
        <Text>
          <strong>Для JavaScript:</strong> <strong>npm</strong> (идёт вместе с Node.js),{" "}
          <strong>Yarn</strong>, <strong>pnpm</strong>. Прежде был популярен <strong>Bower</strong>.
          В других языках свои: pip, Composer, Cargo.
        </Text>
        <Text>
          <strong>Зачем:</strong> не копировать библиотеки вручную, одинаково воспроизводить
          окружение в команде и на сервере.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`npm install lodash
yarn add lodash
pnpm add lodash`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingPackageManager: ArticleData = {
  id: "package-manager",
  title: "Менеджер пакетов",
  links: [
    readAbout(
      "управление пакетами",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_tools/Package_management",
    ),
  ],
  Body,
};
