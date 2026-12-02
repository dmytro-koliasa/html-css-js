import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>SVN (Subversion)</strong> это <strong>централизованная</strong> система: вся
          история на одном сервере, нужна связь с ним для большинства операций. Версии нумеруются
          числами (r123), ветки это копии каталогов.
        </Text>
        <Text>
          <strong>Git</strong> и <strong>Mercurial</strong> это <strong>распределённые</strong>{" "}
          системы: у каждого разработчика <strong>полная копия истории</strong>, коммиты и ветки
          создаются локально и без сети, а затем синхронизируются.
        </Text>
        <Text>
          <strong>Git:</strong> очень быстрые ветки и слияния, гибкость, огромная экосистема
          (GitHub, GitLab), но много команд и сложная терминология. <strong>Mercurial:</strong>{" "}
          похожая модель, более простой и единообразный интерфейс, меньше возможностей изменить
          историю, заметно менее популярен.
        </Text>
        <Text>
          <strong>Сегодня</strong> стандартом разработки стал <strong>Git</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`svn commit -m "fix"      # SVN: сразу на сервер
git commit -m "fix"      # Git: локально, отправка отдельно
git push`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const versionControlGitSvnMercurial: ArticleData = {
  id: "git-svn-mercurial",
  title: "Git, SVN и Mercurial",
  links: [
    readAbout("Git", "https://git-scm.com/book/ru/v2/Введение-О-системе-контроля-версий"),
    readAbout("Mercurial", "https://www.mercurial-scm.org/"),
  ],
  Body,
};
