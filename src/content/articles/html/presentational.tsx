import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Презентационные</strong> теги и атрибуты задают внешний вид прямо в HTML.{" "}
          <strong>Тег</strong> оборачивает содержимое (font, center, big), а{" "}
          <strong>атрибут</strong> настраивает существующий элемент (align, bgcolor).
        </Text>
        <Text>
          Они <strong>устарели</strong>: оформление делают в CSS. Стили от таких атрибутов легко
          перебиваются любым правилом автора.
        </Text>
        <Text>
          В HTML5 часть тегов оставили, <strong>дав им смысл</strong>:
        </Text>
        <Text>
          <strong>b</strong>: привлечь внимание без добавочной важности (ключевые слова).{" "}
          <strong>i</strong>: другой голос или настроение (термин, мысль).
        </Text>
        <Text>
          <strong>u</strong>: нетекстовая пометка (например, ошибка в слове). <strong>s</strong>:
          больше не актуально. <strong>small</strong>: примечания мелким шрифтом.
        </Text>
        <Text>
          Для важности есть <strong>strong</strong>, для смыслового ударения <strong>em</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- устарело -->
<center><font color="red">Скидка</font></center>
<table bgcolor="#eeeeee"></table>

<!-- сейчас -->
<p class="sale"><strong>Скидка</strong></p>
<p><s>1000 ₽</s> 800 ₽ <small>до конца месяца</small></p>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const presentational: ArticleData = {
  id: "presentational",
  title: "Презентационные теги и атрибуты",
  links: [
    readAbout("устаревшие элементы", "https://html.spec.whatwg.org/multipage/obsolete.html"),
    readAbout(
      "текстовые элементы",
      "https://html.spec.whatwg.org/multipage/text-level-semantics.html",
    ),
  ],
  Body,
};
