import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Любое свойство</strong> принимает общие ключевые слова: <strong>initial</strong>{" "}
          (начальное значение из спецификации), <strong>inherit</strong> (как у родителя),{" "}
          <strong>unset</strong> (inherit для наследуемых, иначе initial), <strong>revert</strong>{" "}
          (откат к стилям браузера или пользователя), <strong>revert-layer</strong> (откат к
          предыдущему слою, а если его нет, к предыдущему источнику стилей).
        </Text>
        <Text>
          Свойство <strong>all</strong> применяет такое значение сразу ко всем свойствам, кроме
          direction, unicode-bidi и пользовательских.
        </Text>
        <Text>
          <strong>Селекторы, похожие на регулярные выражения,</strong> это поиск по значению
          атрибута: <strong>^=</strong> начинается с, <strong>$=</strong> заканчивается на,{" "}
          <strong>*=</strong> содержит, <strong>~=</strong> содержит слово, <strong>|=</strong>{" "}
          равно или начинается со значения и дефиса.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`button {
   all: unset;      /* убрать все стили кнопки */
}`}</CodeBlock>
        <CodeBlock lang="css">{`a[href^="https://"] { }   /* внешние ссылки */
a[href$=".pdf"] { }       /* ссылки на PDF */
a[href*="example"] { }    /* есть подстрока */
[class~="card"] { }       /* слово в списке через пробел */
[lang|="en"] { }          /* en, en-US, en-GB */
a[href$=".PDF" i] { }     /* без учёта регистра */`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssUniversalValues: ArticleData = {
  id: "css-universal-values",
  title: "Универсальные значения и атрибуты",
  links: [
    readAbout("all", "https://developer.mozilla.org/ru/docs/Web/CSS/all"),
    readAbout(
      "селекторы атрибутов",
      "https://developer.mozilla.org/ru/docs/Web/CSS/Attribute_selectors",
    ),
  ],
  Body,
};
