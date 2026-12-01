import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Стандарт требует <strong>пропускать непонятное</strong> и разбирать дальше.
        </Text>
        <Text>
          <strong>Зачем:</strong> новые возможности не ломают старые браузеры, и можно писать
          запасные значения.
        </Text>
        <Text>
          Неизвестное свойство или неверное значение отбрасывает{" "}
          <strong>только это объявление</strong>.
        </Text>
        <Text>
          Ошибка в селекторе отбрасывает <strong>всё правило</strong>, даже если остальные селекторы
          в списке верные. Внутри :is() и :where() неверный селектор просто игнорируется.
        </Text>
        <Text>Незакрытые в конце файла блоки закрываются автоматически.</Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.box {
   color: red;
   colr: blue;          /* пропущено только это */
   width: bananas;      /* и это */
}

h1, p::unknown { }      /* отброшено всё правило */
:is(h1, p::unknown) { } /* h1 продолжит работать */`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssErrorHandling: ArticleData = {
  id: "css-error-handling",
  title: "Почему CSS не падает с ошибкой",
  links: [
    readAbout("обработку ошибок", "https://developer.mozilla.org/ru/docs/Web/CSS/Syntax"),
    readAbout("правила разбора", "https://www.w3.org/TR/css-syntax-3/"),
  ],
  Body,
};
