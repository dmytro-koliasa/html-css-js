import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Физический (устройственный) пиксель</strong> это реальная точка на экране.
        </Text>
        <Text>
          <strong>CSS-пиксель</strong> это условная единица, которой измеряются размеры в CSS. Она
          привязана к <strong>углу зрения</strong>, а не к точке экрана.
        </Text>
        <Text>
          <strong>Не всегда равны:</strong> на обычном экране 1 CSS-пиксель равен 1 физическому, а
          на экранах высокой плотности он <strong>занимает несколько физических</strong>. Например,
          при двукратной плотности это 2 на 2 точки. Масштаб страницы в браузере тоже меняет это
          соотношение.
        </Text>
        <Text>
          Поэтому ширина телефона в CSS обычно <strong>360–430px</strong>, хотя физических пикселей
          на нём больше.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`screen.width;               // ширина экрана в CSS-пикселях
window.devicePixelRatio;    // сколько физических пикселей в CSS-пикселе`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignDeviceCssPixels: ArticleData = {
  id: "device-css-pixels",
  title: "Физические и CSS-пиксели",
  links: [
    readAbout(
      "единицы",
      "https://developer.mozilla.org/ru/docs/Learn_web_development/Core/Styling_basics/Values_and_units",
    ),
  ],
  Body,
};
