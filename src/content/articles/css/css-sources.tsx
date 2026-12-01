import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Источников правил три: <strong>стили браузера</strong> (user agent),{" "}
          <strong>пользовательские стили</strong> и <strong>стили автора</strong> сайта.
        </Text>
        <Text>
          <strong>Стили браузера</strong> дают читаемый вид даже без CSS. Это и есть запасной
          вариант.
        </Text>
        <Text>
          <strong>Пользовательские стили</strong> задаёт сам читатель: настройки браузера или
          расширения. Они решают проблемы <strong>доступности</strong>: крупный шрифт, высокий
          контраст.
        </Text>
        <Text>
          Обычно <strong>автор сильнее пользователя, а пользователь сильнее браузера</strong>. С{" "}
          <strong>!important</strong> порядок обратный, поэтому пользователь может настоять на
          своём.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* пользовательский стиль: перебьёт стили сайта */
body {
   font-size: 20px !important;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssSources: ArticleData = {
  id: "css-sources",
  title: "Источники стилей",
  links: [
    readAbout(
      "каскад",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction",
    ),
  ],
  Body,
};
