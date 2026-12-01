import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>img:</strong> простой вариант, кэшируется, но{" "}
          <strong>стилизовать внутренности и запускать скрипты нельзя</strong>.
        </Text>
        <Text>
          <strong>CSS background-image:</strong> для декора, тоже без доступа к внутренностям.
        </Text>
        <Text>
          <strong>Inline svg в HTML:</strong> <strong>полный доступ</strong> из CSS и JavaScript,
          нет отдельного запроса, но разметка увеличивается и не кэшируется отдельно.
        </Text>
        <Text>
          <strong>object и iframe:</strong> отдельный документ, скрипты работают, но стилизация
          снаружи ограничена.
        </Text>
        <Text>
          <strong>Спрайт через use:</strong> один файл с symbol, иконки подключаются через{" "}
          <strong>use href</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<img src="logo.svg" alt="Логотип">

<svg width="24" height="24" aria-hidden="true">
   <use href="sprite.svg#icon-search"></use>
</svg>`}</CodeBlock>
        <CodeBlock lang="css">{`.hero {
   background-image: url("pattern.svg");
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignSvgEmbedding: ArticleData = {
  id: "svg-embedding",
  title: "Способы вставки SVG",
  links: [
    readAbout(
      "SVG как изображение",
      "https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/SVG_as_an_image",
    ),
  ],
  Body,
};
