import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>BFC (Block Formatting Context)</strong> это{" "}
          <strong>независимая область раскладки блоков</strong>: то, что внутри, не взаимодействует
          по float и схлопыванию отступов с тем, что снаружи.
        </Text>
        <Text>Внутри BFC блоки идут сверху вниз, а соседние вертикальные margin схлопываются.</Text>
        <Text>
          <strong>Создают BFC:</strong> корневой элемент, float, position absolute и fixed, display
          flow-root, inline-block и table-cell, overflow кроме visible и clip, прямые дети flex и
          grid (если сами не flex, grid или таблица) и некоторые другие.
        </Text>
        <Text>
          <strong>Что даёт:</strong> контейнер <strong>охватывает свои float</strong>, margin детей
          не выходит наружу, блок не обтекает соседний float.
        </Text>
        <Text>
          <strong>Блочный элемент и BFC не одно и то же:</strong> блочный определяет, как элемент
          сам ведёт себя снаружи, а BFC определяет, как раскладывается его содержимое.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.container {
   display: flow-root; /* создать BFC без побочных эффектов */
}`}</CodeBlock>
        <CodeBlock lang="html">{`<div class="container">
   <img src="cat.jpg" alt="Кот" style="float: left">
   <p>Короткий текст</p>
</div>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssBfc: ArticleData = {
  id: "css-bfc",
  title: "Блочный контекст форматирования",
  links: [
    readAbout(
      "блочный контекст форматирования",
      "https://developer.mozilla.org/ru/docs/Web/Guide/CSS/Block_formatting_context",
    ),
  ],
  Body,
};
