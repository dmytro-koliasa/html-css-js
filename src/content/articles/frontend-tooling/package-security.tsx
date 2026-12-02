import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Риски:</strong> <strong>уязвимости</strong> в зависимостях (в том числе
          вложенных), <strong>вредоносные пакеты</strong>, подмена имён (typosquatting), скрипты
          установки, украденные аккаунты авторов.
        </Text>
        <Text>
          <strong>Проверка:</strong> <strong>npm audit</strong> сообщает об известных уязвимостях, а{" "}
          <strong>npm audit fix</strong> применяет исправления. Помогают Dependabot и Snyk.
        </Text>
        <Text>
          <strong>Фиксация версий:</strong> <strong>package-lock.json</strong> хранит{" "}
          <strong>точное дерево</strong> с версиями и хешами, включая вложенные зависимости.{" "}
          <strong>npm ci</strong> ставит строго по lock-файлу и не меняет его, поэтому подходит для
          CI. Точную версию в package.json можно записать без префикса (
          <strong>--save-exact</strong>).
        </Text>
        <Text>
          <strong>Вложенную зависимость</strong> можно зафиксировать полем{" "}
          <strong>overrides</strong> (в Yarn <strong>resolutions</strong>).
        </Text>
        <Text>
          <strong>Зачем:</strong> воспроизводимые сборки и защита от неожиданных обновлений.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{
   "dependencies": { "express": "4.19.2" },
   "overrides": { "minimist": "1.2.8" }
}`}</CodeBlock>
        <CodeBlock lang="bash">{`npm audit
npm audit fix
npm ci
npm install --save-exact lodash`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingPackageSecurity: ArticleData = {
  id: "package-security",
  title: "Безопасность пакетов и фиксация версий",
  links: [
    readAbout("npm audit", "https://docs.npmjs.com/cli/v10/commands/npm-audit"),
    readAbout("npm ci", "https://docs.npmjs.com/cli/v10/commands/npm-ci"),
  ],
  Body,
};
