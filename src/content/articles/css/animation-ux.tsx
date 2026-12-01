import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Анимация <strong>объясняет, что произошло</strong>: откуда появилось окно, куда уехал
          элемент.
        </Text>
        <Text>
          Даёт <strong>обратную связь</strong> (нажатие, загрузка),{" "}
          <strong>направляет внимание</strong> и делает ожидание менее заметным.
        </Text>
        <Text>
          Хорошая анимация <strong>короткая</strong> (обычно 200–500 мс) и не мешает работе.
        </Text>
        <Text>
          Часть людей плохо переносит движение: учитывайте <strong>prefers-reduced-motion</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`@media (prefers-reduced-motion: reduce) {
   .modal {
      animation: none;
      transition: none;
   }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssAnimationUx: ArticleData = {
  id: "animation-ux",
  title: "Анимация в UX и дизайне",
  links: [
    readAbout(
      "уменьшение движения",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion",
    ),
  ],
  Body,
};
