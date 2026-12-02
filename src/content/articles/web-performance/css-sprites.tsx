import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>CSS-спрайт</strong> это{" "}
          <strong>одна картинка, содержащая много мелких изображений</strong> (иконок). На странице
          показывается нужный участок через <strong>background-position</strong>.
        </Text>
        <Text>
          <strong>Зачем:</strong> <strong>меньше HTTP-запросов</strong>, что важно было для
          HTTP/1.1; один файл кешируется целиком.
        </Text>
        <Text>
          <strong>Минусы:</strong> трудно поддерживать, нельзя удалить одну иконку, при каждом
          изменении перезагружается весь файл. Сейчас чаще используют <strong>SVG-спрайты</strong> и
          отдельные SVG, а при HTTP/2 спрайты нужны реже.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.icon {
   display: inline-block;
   width: 24px;
   height: 24px;
   background: url("sprite.png") no-repeat;
}

.icon-home   { background-position: 0 0; }
.icon-search { background-position: -24px 0; }
.icon-user   { background-position: -48px 0; }`}</CodeBlock>
        <CodeBlock lang="html">{`<span class="icon icon-search"></span>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceCssSprites: ArticleData = {
  id: "css-sprites",
  title: "CSS-спрайты",
  links: [
    readAbout("спрайты", "https://developer.mozilla.org/en-US/docs/Web/CSS/background-position"),
  ],
  Body,
};
