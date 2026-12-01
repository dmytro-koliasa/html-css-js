import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>mouseover</strong> <strong>всплывает</strong> и срабатывает снова, когда курсор
          переходит <strong>на вложенный элемент</strong>: событие приходит родителю при каждом
          входе в любого потомка.
        </Text>
        <Text>
          <strong>mouseenter</strong> <strong>не всплывает</strong> и срабатывает{" "}
          <strong>один раз</strong> при входе курсора в сам элемент, переходы между потомками его не
          вызывают.
        </Text>
        <Text>
          <strong>Парные события:</strong> mouseout и mouseleave.
        </Text>
        <Text>
          <strong>Что выбрать:</strong> mouseenter и mouseleave для подсказок и меню на одном блоке,
          mouseover для делегирования.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: нужен курсор мыши
const card = document.querySelector(".card");

card.addEventListener("mouseover", () => console.log("over"));    // много раз внутри
card.addEventListener("mouseenter", () => console.log("enter"));  // один раз`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiMouseenterVsMouseover: ArticleData = {
  id: "mouseenter-vs-mouseover",
  title: "mouseenter и mouseover",
  links: [
    readAbout(
      "mouseenter",
      "https://developer.mozilla.org/en-US/docs/Web/API/Element/mouseenter_event",
    ),
  ],
  Body,
};
