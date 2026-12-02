import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Prettier</strong> это <strong>форматировщик кода с жёсткими правилами</strong>: он
          разбирает код и <strong>печатает его заново</strong> в единообразном виде, почти не
          учитывая исходное форматирование.
        </Text>
        <Text>
          <strong>Языки:</strong> JavaScript, TypeScript, JSX, <strong>CSS, SCSS, Less</strong>,
          HTML, JSON, Markdown, YAML.
        </Text>
        <Text>
          <strong>Отличие от линтера:</strong> Prettier <strong>только форматирует</strong>{" "}
          (отступы, кавычки, переносы), а не ищет ошибки. Их используют вместе (конфликты убирает{" "}
          <strong>eslint-config-prettier</strong>).
        </Text>
        <Text>
          <strong>Команды:</strong> <strong>--write</strong> (исправить), <strong>--check</strong>{" "}
          (проверить в CI). Настройки немногочисленны, лежат в <strong>.prettierrc</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`npx prettier --write "src/**/*.{js,scss}"
npx prettier --check "src/**/*.{js,scss}"`}</CodeBlock>
        <CodeBlock lang="json">{`{ "printWidth": 100, "singleQuote": false, "semi": true }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingPrettier: ArticleData = {
  id: "prettier",
  title: "Prettier",
  links: [readAbout("Prettier", "https://prettier.io/docs/")],
  Body,
};
