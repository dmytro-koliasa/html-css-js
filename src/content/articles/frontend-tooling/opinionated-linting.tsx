import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Opinionated</strong> (с готовым мнением): инструмент{" "}
          <strong>навязывает один стиль</strong> почти без настроек. Примеры:{" "}
          <strong>Prettier</strong>, gofmt, StandardJS, JSLint. Плюсы: нет споров о стиле, ничего не
          надо настраивать. Минусы: стиль не изменить.
        </Text>
        <Text>
          <strong>Nonopinionated:</strong> инструмент <strong>ничего не навязывает</strong>, всё
          задаётся правилами. Примеры: <strong>ESLint</strong> и <strong>Stylelint</strong> без
          готовых конфигов. Плюсы: подстраивается под команду. Минусы: нужно настраивать и
          согласовывать правила.
        </Text>
        <Text>
          <strong>На практике:</strong> форматирование отдают Prettier, а правила качества
          настраиваемому линтеру.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="json">{`{
   "extends": ["standard"],
   "rules": { "semi": ["error", "always"] }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingOpinionatedLinting: ArticleData = {
  id: "opinionated-linting",
  title: "Opinionated и nonopinionated инструменты",
  links: [readAbout("философия Prettier", "https://prettier.io/docs/rationale")],
  Body,
};
