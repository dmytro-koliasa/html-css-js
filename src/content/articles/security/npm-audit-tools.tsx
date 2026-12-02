import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>npm audit</strong> отправляет список зависимостей проекта в реестр и{" "}
          <strong>сообщает об известных уязвимостях</strong> с уровнем опасности и способом
          исправления (<strong>npm audit fix</strong>).
        </Text>
        <Text>
          <strong>Зачем:</strong> современные проекты зависят от сотен пакетов, и ошибка в любом из
          них становится вашей проблемой.
        </Text>
        <Text>
          <strong>Похожие средства:</strong> <strong>Dependabot</strong> (GitHub, автоматические
          pull request с обновлениями), <strong>Snyk</strong>, <strong>OSV-Scanner</strong> и база
          уязвимостей <strong>OSV</strong>, <strong>GitHub Advisory Database</strong>,{" "}
          <strong>Renovate</strong>, <strong>pnpm audit</strong> и <strong>yarn audit</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`npm audit
npm audit --omit=dev
npm audit fix`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const securityNpmAuditTools: ArticleData = {
  id: "npm-audit-tools",
  title: "npm audit и аналоги",
  links: [
    readAbout("npm audit", "https://docs.npmjs.com/cli/v10/commands/npm-audit"),
    readAbout("Dependabot", "https://docs.github.com/en/code-security/dependabot"),
  ],
  Body,
};
