import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Информативная картинка:</strong> <strong>alt с кратким описанием</strong> смысла,
          а не «картинка» и не имени файла.
        </Text>
        <Text>
          <strong>Декоративная:</strong> <strong>пустой alt=""</strong> (или фон в CSS), скринридер
          её пропустит. Атрибут нужно оставить, иначе прочитают имя файла.
        </Text>
        <Text>
          <strong>Картинка-ссылка или кнопка:</strong> alt описывает{" "}
          <strong>действие или цель</strong>, а не вид.
        </Text>
        <Text>
          <strong>Сложная (график, схема):</strong> короткий alt и{" "}
          <strong>подробное описание</strong> рядом (текст, таблица, aria-describedby).
        </Text>
        <Text>
          <strong>Картинка с текстом:</strong> alt содержит этот текст.{" "}
          <strong>Иконка с подписью:</strong> alt пустой, чтобы не дублировать.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<img src="cat.jpg" alt="Рыжий кот спит на подоконнике">
<img src="divider.png" alt="">
<a href="/"><img src="logo.svg" alt="На главную"></a>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoAccessibleImages: ArticleData = {
  id: "accessible-images",
  title: "Доступные изображения",
  links: [readAbout("alt", "https://www.w3.org/WAI/tutorials/images/")],
  Body,
};
