import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Reflow (layout)</strong> это <strong>пересчёт размеров и положения</strong>{" "}
          элементов. Дорогая операция: может затронуть всю страницу.
        </Text>
        <Text>
          <strong>Repaint (paint)</strong> это <strong>перерисовка пикселей</strong> без изменения
          геометрии.
        </Text>
        <Text>
          <strong>Вызывают reflow:</strong> изменение размеров, отступов, шрифта, добавление и
          удаление элементов, изменение размера окна, а также <strong>чтение геометрии</strong>{" "}
          сразу после записи.
        </Text>
        <Text>
          <strong>Вызывают только repaint:</strong> color, background, visibility, box-shadow,
          outline.
        </Text>
        <Text>
          <strong>Только композиция</strong> (самое дешёвое): transform и opacity.
        </Text>
        <Text>
          <strong>Почему важно:</strong> от этого зависит плавность. Reflow включает и repaint.
        </Text>
        <Text>
          <strong>Отладка:</strong> вкладка <strong>Performance</strong> (события Layout и Paint),
          во вкладке Rendering <strong>Paint flashing</strong> и{" "}
          <strong>Layout Shift Regions</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: метод показывает стоимость
const box = document.querySelector(".box");

box.style.width = "200px";             // reflow → repaint
box.style.color = "red";               // repaint
box.style.transform = "scale(1.1)";    // композиция`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiRepaintReflow: ArticleData = {
  id: "repaint-reflow",
  title: "Repaint и Reflow",
  links: [
    readAbout("конвейер отрисовки", "https://web.dev/articles/rendering-performance"),
    readAbout("анализ в DevTools", "https://developer.chrome.com/docs/devtools/performance"),
  ],
  Body,
};
