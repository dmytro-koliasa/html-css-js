import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>npm run имя</strong> запускает команду из раздела <strong>scripts</strong> файла
          package.json. Перед запуском npm добавляет <strong>node_modules/.bin</strong> в PATH,
          поэтому локальные инструменты вызываются по имени, без глобальной установки.
        </Text>
        <Text>
          <strong>Придуман</strong> как простой способ описать задачи проекта (сборка, тесты,
          запуск) без task runner.
        </Text>
        <Text>
          <strong>Хуки:</strong> для любого скрипта можно задать <strong>pre</strong> и{" "}
          <strong>post</strong>-версии: <strong>pretest</strong> выполнится до <strong>test</strong>
          , <strong>posttest</strong> после.
        </Text>
        <Text>
          <strong>Жизненный цикл:</strong> <strong>preinstall</strong>, <strong>install</strong>,{" "}
          <strong>postinstall</strong>, <strong>prepare</strong> (после установки и перед
          публикацией), <strong>prepublishOnly</strong>, <strong>prepack</strong>,{" "}
          <strong>postpack</strong>. <strong>Пользовательские скрипты:</strong> start и test
          запускаются без слова run.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{
   "scripts": {
      "pretest": "echo pretest",
      "test": "echo test",
      "posttest": "echo posttest",
      "prepare": "husky"
   }
}`}</CodeBlock>
        <CodeBlock lang="text">{`$ npm run test
pretest
test
posttest`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingNpmRunHooks: ArticleData = {
  id: "npm-run-hooks",
  title: "npm run и хуки",
  links: [readAbout("скрипты npm", "https://docs.npmjs.com/cli/v10/using-npm/scripts")],
  Body,
};
