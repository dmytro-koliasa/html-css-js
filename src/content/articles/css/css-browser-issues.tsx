import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Сначала <strong>воспроизвести проблему</strong> в нужном браузере и сократить её до
          минимального примера.
        </Text>
        <Text>
          <strong>Проверить поддержку</strong> свойства на caniuse или MDN.
        </Text>
        <Text>
          Дать <strong>запасное значение</strong>, а новое объявить ниже: непонятное объявление
          браузер пропустит.
        </Text>
        <Text>
          Проверять возможности через <strong>@supports</strong>, а не определять браузер по user
          agent.
        </Text>
        <Text>
          Префиксы добавлять инструментом (<strong>Autoprefixer</strong>). Хаки под конкретный
          браузер оставлять на крайний случай и комментировать.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.page {
   height: 100vh;    /* запасной вариант */
   height: 100dvh;   /* поймут новые браузеры */
}

@supports (display: grid) {
   .list {
      display: grid;
   }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssBrowserIssues: ArticleData = {
  id: "css-browser-issues",
  title: "Проблемы в разных браузерах",
  links: [
    readAbout("определение поддержки", "https://developer.mozilla.org/ru/docs/Web/CSS/@supports"),
    readAbout("поддержку свойств", "https://caniuse.com/"),
  ],
  Body,
};
