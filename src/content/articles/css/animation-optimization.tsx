import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Анимируйте <strong>transform и opacity</strong>: они обычно не вызывают пересчёт раскладки
          и перерисовку.
        </Text>
        <Text>
          Не анимируйте width, height, top, left, margin: каждый кадр браузер{" "}
          <strong>заново считает раскладку</strong>.
        </Text>
        <Text>
          В JavaScript используйте <strong>requestAnimationFrame</strong> и не чередуйте чтение и
          запись геометрии.
        </Text>
        <Text>
          Ограничивайте число анимируемых элементов и площадь перерисовки, отключайте анимации вне
          экрана.
        </Text>
        <Text>
          <strong>will-change</strong> применяйте точечно и проверяйте результат в DevTools.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* плохо: пересчёт раскладки */
.menu { transition: left 0.3s; }

/* хорошо */
.menu { transition: transform 0.3s; }
.menu.closed { transform: translateX(-100%); }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssAnimationOptimization: ArticleData = {
  id: "animation-optimization",
  title: "Оптимизация анимаций",
  links: [readAbout("производительность анимаций", "https://web.dev/articles/animations-guide")],
  Body,
};
