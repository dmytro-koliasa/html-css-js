import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>autoprefixer:</strong> добавляет вендорные префиксы.
        </Text>
        <Text>
          <strong>postcss-preset-env:</strong> переводит{" "}
          <strong>современный CSS в понятный выбранным браузерам</strong>.
        </Text>
        <Text>
          <strong>cssnano:</strong> минификатор CSS.
        </Text>
        <Text>
          <strong>postcss-import:</strong> вставляет файлы из @import прямо в результат.
        </Text>
        <Text>
          <strong>postcss-nested:</strong> разворачивает вложенные правила, как в Sass.
        </Text>
        <Text>
          <strong>postcss-simple-vars</strong> и <strong>postcss-mixins:</strong> переменные и
          миксины в стиле Sass.
        </Text>
        <Text>
          <strong>postcss-custom-media:</strong> собственные имена для media queries.
        </Text>
        <Text>
          <strong>postcss-url:</strong> переписывает или встраивает адреса в url().
        </Text>
        <Text>
          <strong>postcss-modules:</strong> изолирует селекторы внутри компонентов.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`module.exports = {
   plugins: [
      require('postcss-import'),
      require('postcss-nested'),
      require('postcss-preset-env'),
      require('cssnano'),
   ],
};`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingPostcssPlugins: ArticleData = {
  id: "postcss-plugins",
  title: "Плагины PostCSS",
  links: [
    readAbout("каталог плагинов", "https://github.com/postcss/postcss/blob/main/docs/plugins.md"),
    readAbout("postcss-preset-env", "https://preset-env.cssdb.org/"),
    readAbout("cssnano", "https://cssnano.github.io/cssnano/"),
  ],
  Body,
};
