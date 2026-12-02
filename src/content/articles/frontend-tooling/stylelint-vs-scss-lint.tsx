import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>stylelint:</strong> современный линтер на <strong>PostCSS</strong>: CSS,{" "}
          <strong>SCSS</strong>, Sass, Less, <strong>более 100 правил</strong>, плагины и общие
          конфиги, автоисправление. <strong>Активно развивается.</strong>
        </Text>
        <Text>
          <strong>scss-lint:</strong> линтер для SCSS на <strong>Ruby</strong>. Его авторы пишут,
          что команда Sass перешла на Dart и Ruby-версия <strong>больше не развивается</strong>, и
          рекомендуют stylelint.
        </Text>
        <Text>
          <strong>sass-lint:</strong> линтер на <strong>Node.js</strong> для Sass и SCSS. Развитие{" "}
          <strong>прекратилось</strong>, а поддержка нового синтаксиса отсутствует.
        </Text>
        <Text>
          <strong>scss-lint и sass-lint</strong> различаются платформой (Ruby и Node.js), набором
          правил и форматом настроек, но сейчас <strong>выбирать между ними не нужно</strong>:
          используйте stylelint.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`npm install --save-dev stylelint stylelint-config-standard-scss
npx stylelint "src/**/*.scss"`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingStylelintVsScssLint: ArticleData = {
  id: "stylelint-vs-scss-lint",
  title: "stylelint, scss-lint и sass-lint",
  links: [
    readAbout("stylelint", "https://stylelint.io/"),
    readAbout("scss-lint", "https://github.com/sds/scss-lint"),
    readAbout("sass-lint", "https://github.com/sasstools/sass-lint"),
  ],
  Body,
};
