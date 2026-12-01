import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>picture</strong> позволяет <strong>выбирать источник по условиям</strong>, а не
          только по размеру.
        </Text>
        <Text>
          <strong>Art direction:</strong> на узком экране показать другой кадр (кроп), а не просто
          уменьшенный.
        </Text>
        <Text>
          <strong>Форматы:</strong> отдать современный формат (AVIF, WebP), а остальным запасной
          (JPEG).
        </Text>
        <Text>
          <strong>Как выбирает браузер:</strong> просматривает <strong>source сверху вниз</strong>,
          берёт <strong>первый</strong>, у которого подходят media и type, и использует его srcset.
          Если подходящего нет, берётся <strong>img</strong>. Тег <strong>img обязателен</strong>:
          он отображает картинку, и на нём задают alt.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<picture>
   <source media="(min-width: 800px)" srcset="wide.avif" type="image/avif">
   <source media="(min-width: 800px)" srcset="wide.jpg">
   <source srcset="square.jpg">
   <img src="square.jpg" width="400" height="400" alt="Описание">
</picture>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignPicture: ArticleData = {
  id: "picture",
  title: "Элемент picture",
  links: [
    readAbout(
      "picture",
      "https://developer.mozilla.org/ru/docs/Web/HTML/Reference/Elements/picture",
    ),
    readAbout(
      "выбор источника в стандарте",
      "https://html.spec.whatwg.org/multipage/embedded-content.html",
    ),
  ],
  Body,
};
