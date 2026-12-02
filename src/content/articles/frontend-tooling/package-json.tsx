import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>package.json</strong> это <strong>описание проекта</strong>: имя, версия,{" "}
          <strong>скрипты</strong>, <strong>зависимости</strong>, точка входа, лицензия,
          поддерживаемые версии Node (engines).
        </Text>
        <Text>
          <strong>dependencies</strong> нужны <strong>для работы приложения</strong> (React,
          lodash). <strong>devDependencies</strong> нужны{" "}
          <strong>только при разработке и сборке</strong> (ESLint, Prettier, webpack, тесты).
        </Text>
        <Text>
          <strong>Практический смысл:</strong> при установке на сервер можно пропустить
          devDependencies (<strong>npm install --omit=dev</strong>). Для библиотек важна разница:
          зависимости ставятся вместе с ней, а devDependencies нет.
        </Text>
        <Text>
          <strong>Ещё есть:</strong> <strong>peerDependencies</strong> (совместимые версии
          хост-пакета), <strong>optionalDependencies</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{
   "name": "my-app",
   "version": "1.0.0",
   "scripts": { "build": "webpack" },
   "dependencies": { "react": "^19.0.0" },
   "devDependencies": { "eslint": "^9.0.0", "webpack": "^5.0.0" },
   "engines": { "node": ">=20" }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingPackageJson: ArticleData = {
  id: "package-json",
  title: "package.json, dependencies и devDependencies",
  links: [readAbout("package.json", "https://docs.npmjs.com/cli/v10/configuring-npm/package-json")],
  Body,
};
