import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>npm</strong> (Node Package Manager) это менеджер пакетов Node.js и{" "}
          <strong>реестр пакетов</strong> с открытыми библиотеками.
        </Text>
        <Text>
          <strong>Локально:</strong> <strong>npm install пакет</strong> ставит в папку{" "}
          <strong>node_modules</strong> проекта и записывает в package.json. Пакет доступен только
          этому проекту.
        </Text>
        <Text>
          <strong>Глобально:</strong> <strong>npm install -g пакет</strong> ставит в системную
          папку, чтобы пользоваться как <strong>командой в терминале</strong> (из любого каталога).
          Для разовых запусков есть <strong>npx</strong>.
        </Text>
        <Text>
          <strong>Дополнительно:</strong> <strong>--save-dev</strong> (-D) для инструментов
          разработки, <strong>npm uninstall</strong>, <strong>npm update</strong>,{" "}
          <strong>npm ci</strong> (точная установка по lock-файлу).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`npm install                 # все зависимости из package.json
npm install lodash          # локально
npm install --save-dev eslint
npm install -g http-server  # глобально
npx http-server .`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingNpmInstall: ArticleData = {
  id: "npm-install",
  title: "npm и установка модулей",
  links: [readAbout("npm install", "https://docs.npmjs.com/cli/v10/commands/npm-install")],
  Body,
};
