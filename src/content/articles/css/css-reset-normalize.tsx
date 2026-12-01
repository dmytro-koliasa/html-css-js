import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Reset</strong> <strong>убирает почти все стили браузера</strong>: отступы, размеры
          заголовков, маркеры списков. Всё оформление приходится задавать заново.
        </Text>
        <Text>
          <strong>Normalize</strong> <strong>сохраняет полезные стили по умолчанию</strong>, но
          выравнивает различия между браузерами и исправляет их ошибки.
        </Text>
        <Text>
          <strong>Что выбрать:</strong> для своей дизайн-системы удобен небольшой reset, для
          текстовых страниц удобнее normalize. Это зависит от проекта.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* маленький reset */
*, *::before, *::after {
   box-sizing: border-box;
}
body, h1, h2, h3, p, ul {
   margin: 0;
   padding: 0;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssResetNormalize: ArticleData = {
  id: "css-reset-normalize",
  title: "Reset и normalize",
  links: [readAbout("normalize.css", "https://necolas.github.io/normalize.css/")],
  Body,
};
