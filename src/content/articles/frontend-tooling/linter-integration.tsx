import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Редактор:</strong> расширения ESLint и Stylelint для VS Code, подсветка и
          исправление при сохранении.
        </Text>
        <Text>
          <strong>Git-хуки:</strong> <strong>Husky</strong> запускает <strong>pre-commit</strong>, а{" "}
          <strong>lint-staged</strong> проверяет <strong>только изменённые файлы</strong>.
        </Text>
        <Text>
          <strong>CI/CD:</strong> шаг сборки выполняет <strong>npm run lint</strong>, ненулевой код
          выхода блокирует слияние.
        </Text>
        <Text>
          <strong>Наследование конфигурации:</strong> <strong>extends</strong> подключает{" "}
          <strong>общий конфиг</strong> (eslint-config-..., stylelint-config-standard), поверх
          которого переопределяют правила. В ESLint новой плоской конфигурации это{" "}
          <strong>массив</strong>, где следующие элементы <strong>перекрывают</strong> предыдущие. В
          Stylelint есть <strong>overrides</strong> для отдельных файлов, а в monorepo общий конфиг
          лежит в корне.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{
   "scripts": { "lint": "eslint . && stylelint \\"**/*.scss\\"" },
   "lint-staged": {
      "*.js": "eslint --fix",
      "*.scss": "stylelint --fix"
   }
}`}</CodeBlock>
        <CodeBlock lang="bash">{`npx husky init
echo "npx lint-staged" > .husky/pre-commit`}</CodeBlock>
        <CodeBlock lang="json">{`{
   "extends": ["stylelint-config-standard-scss"],
   "rules": { "max-nesting-depth": 2 }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingLinterIntegration: ArticleData = {
  id: "linter-integration",
  title: "Линтинг в редакторе, хуках и CI. Наследование конфигурации",
  links: [
    readAbout("lint-staged", "https://github.com/lint-staged/lint-staged"),
    readAbout("Husky", "https://typicode.github.io/husky/"),
  ],
  Body,
};
