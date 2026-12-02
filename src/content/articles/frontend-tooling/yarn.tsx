import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Yarn</strong> это менеджер пакетов от Facebook (2016). На момент появления дал{" "}
          <strong>lock-файл</strong>, <strong>параллельную установку</strong>,{" "}
          <strong>офлайн-кеш</strong> и воспроизводимые сборки, чего в npm тогда не было.
        </Text>
        <Text>
          <strong>Сейчас:</strong> npm догнал большинство возможностей (package-lock.json,
          скорость), поэтому разница меньше. <strong>Yarn Classic (1.x)</strong> почти не
          развивается, актуальный <strong>Yarn 4</strong> (Berry) предлагает{" "}
          <strong>Plug'n'Play</strong> (без папки node_modules) и workspaces.
        </Text>
        <Text>
          <strong>Команды различаются:</strong> yarn add вместо npm install, yarn вместо npm
          install. Реестр <strong>общий</strong> (npm registry). <strong>pnpm</strong> экономит
          место, <strong>храня пакеты в общем хранилище</strong> и подключая их ссылками.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`npm install lodash          # npm
yarn add lodash             # Yarn
pnpm add lodash             # pnpm`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingYarn: ArticleData = {
  id: "yarn",
  title: "Yarn и его отличие от npm",
  links: [readAbout("Yarn", "https://yarnpkg.com/"), readAbout("pnpm", "https://pnpm.io/")],
  Body,
};
