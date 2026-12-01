import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Внутри <strong>figure</strong> допустимо <strong>любое потоковое содержимое</strong>:
          картинки, код, цитаты, таблицы, видео.
        </Text>
        <Text>
          Подпись <strong>figcaption</strong> необязательна. Она может стоять{" "}
          <strong>только первой или последней</strong>, и она одна.
        </Text>
        <Text>
          Содержимое должно быть <strong>самостоятельным</strong>: обычно на него ссылаются из
          текста, и его можно вынести без потери смысла основного рассказа.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<figure>
   <img src="cat.jpg" alt="Рыжий кот спит на подоконнике">
   <figcaption>Рис. 1. Кот в полдень</figcaption>
</figure>

<figure>
   <figcaption>Пример на JavaScript</figcaption>
   <pre><code>console.log('Привет');</code></pre>
</figure>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const figure: ArticleData = {
  id: "figure",
  title: "Содержимое figure",
  links: [readAbout("figure", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/figure")],
  Body,
};
