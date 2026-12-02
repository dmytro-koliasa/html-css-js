import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>LTS (Long-Term Support)</strong> это версия с{" "}
          <strong>долгосрочной поддержкой</strong>: в ней{" "}
          <strong>исправляют критические ошибки и уязвимости</strong> примерно{" "}
          <strong>30 месяцев</strong>, а новые возможности не ломают совместимость.
        </Text>
        <Text>
          <strong>У Node.js</strong> чётные основные версии становятся LTS. Нечётные это короткие
          текущие версии для экспериментов. Начиная с Node.js 27 цикл меняется: каждая основная
          версия перейдёт в LTS после шести месяцев в статусе Current.
        </Text>
        <Text>
          <strong>Почему важно:</strong> документация Node.js советует для продакшена{" "}
          <strong>только Active LTS и Maintenance LTS</strong>. После окончания поддержки версия
          перестаёт получать исправления безопасности.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{
   "engines": { "node": ">=24" }
}`}</CodeBlock>
        <CodeBlock lang="bash">{`node --version
nvm install --lts`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingLts: ArticleData = {
  id: "lts",
  title: "LTS-версия",
  links: [readAbout("релизы Node.js", "https://nodejs.org/en/about/previous-releases")],
  Body,
};
