import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Уровни <strong>h1–h6</strong> показывают <strong>иерархию разделов</strong>. Все заголовки
          по порядку образуют оглавление страницы (headings flow).
        </Text>
        <Text>
          На странице должен быть заголовок первого уровня. Обычно делают <strong>один h1</strong> с
          названием страницы.
        </Text>
        <Text>
          <strong>Не пропускайте уровни вниз:</strong> после h2 может идти h2, h3 или более высокий
          уровень, но не h4.
        </Text>
        <Text>
          <strong>Не выбирайте уровень ради размера шрифта.</strong> Вложенность section уровень
          заголовка сама не понижает.
        </Text>
        <Text>
          <strong>Практический смысл:</strong> пользователи скринридеров перемещаются по заголовкам,
          поисковики видят структуру.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<h1>Рецепты</h1>
   <h2>Супы</h2>
      <h3>Борщ</h3>
      <h3>Уха</h3>
   <h2>Десерты</h2>
      <h3>Пирог</h3>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const headings: ArticleData = {
  id: "headings",
  title: "Заголовки h1–h6",
  links: [
    readAbout(
      "заголовки",
      "https://developer.mozilla.org/ru/docs/Web/HTML/Element/Heading_Elements",
    ),
    readAbout("структуру заголовков", "https://html.spec.whatwg.org/multipage/sections.html"),
  ],
  Body,
};
