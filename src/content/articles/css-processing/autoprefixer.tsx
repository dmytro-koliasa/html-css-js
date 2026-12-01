import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Autoprefixer</strong> это плагин PostCSS, который{" "}
          <strong>добавляет вендорные префиксы</strong> (-webkit-, -moz- и другие) к правилам CSS.
        </Text>
        <Text>
          <strong>Данные</strong> берёт с сайта <strong>Can I Use</strong>: учитывает, какие
          браузеры вам нужны и что им требуется.
        </Text>
        <Text>
          <strong>Список браузеров</strong> задаётся в файле <strong>.browserslistrc</strong> или в
          package.json (ключ <strong>browserslist</strong>).
        </Text>
        <Text>
          <strong>Префиксы вручную не пишут</strong>: в исходниках оставляют стандартное свойство.
        </Text>
        <Text>
          <strong>Важно:</strong> Autoprefixer только добавляет префиксы,{" "}
          <strong>полифилов не добавляет</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`# .browserslistrc
last 2 versions
> 1%
not dead`}</CodeBlock>
        <CodeBlock lang="css">{`/* исходный код */
.box {
   user-select: none;
}

/* результат зависит от списка браузеров, например */
.box {
   -webkit-user-select: none;
   user-select: none;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingAutoprefixer: ArticleData = {
  id: "autoprefixer",
  title: "Autoprefixer",
  links: [
    readAbout("Autoprefixer", "https://github.com/postcss/autoprefixer"),
    readAbout("Browserslist", "https://github.com/browserslist/browserslist"),
  ],
  Body,
};
