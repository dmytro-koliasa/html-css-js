import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Монорепозиторий</strong> это{" "}
          <strong>один репозиторий с несколькими связанными проектами</strong> (приложения,
          библиотеки), у которых чётко описаны связи.
        </Text>
        <Text>
          <strong>Инструменты:</strong> <strong>workspaces</strong> в npm, Yarn и pnpm,{" "}
          <strong>Nx</strong>, <strong>Turborepo</strong>, <strong>Lerna</strong>.
        </Text>
        <Text>
          <strong>Плюсы:</strong> общий код и конфиги, <strong>атомарные изменения</strong> сразу в
          нескольких пакетах, единые версии зависимостей. <strong>Минусы:</strong> рост размера,
          сложнее CI и права доступа, нужны инструменты для запуска только затронутых проектов.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{
   "name": "my-monorepo",
   "private": true,
   "workspaces": ["apps/*", "packages/*"]
}`}</CodeBlock>
        <CodeBlock lang="text">{`my-monorepo/
   apps/web/
   apps/admin/
   packages/ui/`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingMonorepo: ArticleData = {
  id: "monorepo",
  title: "Монорепозиторий",
  links: [readAbout("monorepo", "https://monorepo.tools/")],
  Body,
};
