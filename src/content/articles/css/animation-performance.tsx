import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          При 60 кадрах в секунду на кадр есть около <strong>16,7 мс</strong>. Не успели: видны
          рывки.
        </Text>
        <Text>
          <strong>Paint</strong> это заполнение пикселей: текст, цвета, тени, картинки. Тени и
          размытия дороги.
        </Text>
        <Text>
          <strong>Отрисовка на GPU:</strong> видеокарта растрирует и складывает слои. Это быстро для
          сдвига и прозрачности, но требует памяти и передачи данных.
        </Text>
        <Text>
          <strong>Проблемы:</strong> пересчёт раскладки в каждом кадре, большие области перерисовки,
          слишком много слоёв, долгий JavaScript.
        </Text>
        <Text>
          <strong>Отладка:</strong> панель <strong>Performance</strong> и во вкладке Rendering{" "}
          <strong>Paint flashing</strong> и счётчик кадров.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// плохо: чтение и запись чередуются, раскладка считается много раз
items.forEach((el) => {
   el.style.width = box.offsetWidth + 'px';
});

// лучше: прочитать один раз
const width = box.offsetWidth;
items.forEach((el) => {
   el.style.width = width + 'px';
});`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssAnimationPerformance: ArticleData = {
  id: "animation-performance",
  title: "Производительность, GPU и paint",
  links: [
    readAbout(
      "пути отрисовки",
      "https://developer.mozilla.org/ru/docs/Web/Performance/Critical_rendering_path",
    ),
    readAbout(
      "упрощение отрисовки",
      "https://web.dev/articles/simplify-paint-complexity-and-reduce-paint-areas",
    ),
  ],
  Body,
};
