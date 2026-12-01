import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Dart Sass</strong> это <strong>основная и активно поддерживаемая</strong>{" "}
          реализация. Написана на языке <strong>Dart</strong>, распространяется в виде пакета{" "}
          <strong>sass</strong> для npm и как отдельная программа.
        </Text>
        <Text>
          <strong>LibSass</strong> (на C/C++) и обёртки вроде <strong>node-sass</strong> достигли{" "}
          <strong>конца жизни</strong>: LibSass в октябре 2025 года.
        </Text>
        <Text>
          <strong>Ruby Sass</strong>, первая реализация, <strong>не поддерживается</strong> с 26
          марта 2019 года.
        </Text>
        <Text>
          Новые возможности (модули @use, math.div) появляются <strong>только в Dart Sass</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`npm install sass
npx sass styles.scss styles.css`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassImplementations: ArticleData = {
  id: "sass-implementations",
  title: "На чём написан Sass и какие реализации живы",
  links: [
    readAbout("Dart Sass", "https://sass-lang.com/dart-sass/"),
    readAbout("о LibSass", "https://sass-lang.com/libsass/"),
  ],
  Body,
};
