import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>ul</strong>: список, где <strong>порядок не важен</strong>. <strong>ol</strong>:
          список, где <strong>порядок важен</strong> (шаги, рейтинг).
        </Text>
        <Text>
          <strong>dl</strong>: список пар <strong>«название — значение»</strong>: dt это термин, dd
          его описание.
        </Text>
        <Text>
          <strong>figure</strong>: самостоятельный фрагмент с необязательной подписью.{" "}
          <strong>table</strong>: данные в строках и столбцах.
        </Text>
        <Text>
          Базовые теги: <strong>h1–h6</strong> (заголовки), <strong>p</strong> (абзац),{" "}
          <strong>a</strong> (ссылка), <strong>img</strong> (картинка), <strong>div</strong> и{" "}
          <strong>span</strong> (обёртки без смысла).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<ul>
   <li>Молоко</li>
   <li>Хлеб</li>
</ul>

<ol start="3" reversed>
   <li>Бронза</li>
   <li>Серебро</li>
   <li>Золото</li>
</ol>

<dl>
   <dt>HTML</dt>
   <dd>Язык разметки</dd>
   <dt>CSS</dt>
   <dd>Язык стилей</dd>
</dl>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const listsAndBlocks: ArticleData = {
  id: "lists-and-blocks",
  title: "Списки и базовые конструкции",
  links: [
    readAbout("ul", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/ul"),
    readAbout("dl", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/dl"),
  ],
  Body,
};
