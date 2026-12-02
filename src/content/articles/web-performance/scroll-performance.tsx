import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Не вешайте тяжёлые обработчики на scroll</strong>: используйте{" "}
          <strong>IntersectionObserver</strong> или ограничивайте частоту.
        </Text>
        <Text>
          <strong>Пассивные слушатели</strong> touch и wheel (
          <strong>&#123; passive: true &#125;</strong>) не мешают прокрутке.
        </Text>
        <Text>
          <strong>Не провоцируйте пересчёт раскладки</strong> при прокрутке (чтение размеров
          вперемешку с записью).
        </Text>
        <Text>
          <strong>Лёгкая отрисовка:</strong> меньше тяжёлых теней и фильтров, анимации через{" "}
          <strong>transform и opacity</strong>, при необходимости <strong>will-change</strong>,{" "}
          <strong>contain</strong> и <strong>content-visibility: auto</strong> для длинных страниц.
        </Text>
        <Text>
          <strong>Меньше DOM</strong> и <strong>виртуализация длинных списков</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.card {
   content-visibility: auto;
   contain-intrinsic-size: auto 300px;   /* пропустить отрисовку, пока не на экране */
}`}</CodeBlock>
        <CodeBlock>{`// skip: нужна страница
window.addEventListener("scroll", onScroll, { passive: true });`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceScrollPerformance: ArticleData = {
  id: "scroll-performance",
  title: "Производительность прокрутки",
  links: [readAbout("прокрутка", "https://web.dev/articles/rendering-performance")],
  Body,
};
