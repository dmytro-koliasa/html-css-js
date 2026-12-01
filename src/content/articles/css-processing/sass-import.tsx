import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>@use "файл"</strong> подключает файл как <strong>модуль</strong>: его переменные,
          миксины и функции доступны через <strong>пространство имён</strong>. Стили модуля попадают
          в результат один раз.
        </Text>
        <Text>
          <strong>@forward</strong> передаёт содержимое модуля дальше, чтобы собрать один
          файл-индекс.
        </Text>
        <Text>
          <strong>@import</strong> подключал файлы <strong>в общую область видимости</strong>. Он{" "}
          <strong>устарел</strong> (с Dart Sass 1.80.0), его планируют удалить в Dart Sass 3.0:
          из-за него смешиваются имена и файлы стилей дублируются.
        </Text>
        <Text>
          Расширение и подчёркивание в начале имени <strong>можно не писать</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="scss">{`// _variables.scss
$primary: #2c87ce;

// style.scss
@use "variables";

a {
   color: variables.$primary;
}`}</CodeBlock>
        <CodeBlock lang="scss">{`@use "variables" as v;      // короткое имя
@use "variables" as *;      // без пространства имён`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassImport: ArticleData = {
  id: "sass-import",
  title: "Подключение файлов",
  links: [
    readAbout("@use", "https://sass-lang.com/documentation/at-rules/use/"),
    readAbout("@forward", "https://sass-lang.com/documentation/at-rules/forward/"),
    readAbout("@import", "https://sass-lang.com/documentation/at-rules/import/"),
  ],
  Body,
};
