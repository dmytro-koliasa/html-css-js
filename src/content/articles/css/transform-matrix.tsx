import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Любая двумерная трансформация описывается <strong>матрицей из шести чисел</strong>:
          matrix(a, b, c, d, tx, ty).
        </Text>
        <Text>
          <strong>a и d</strong> отвечают за масштаб, <strong>b и c</strong> за наклон и поворот,{" "}
          <strong>tx и ty</strong> за сдвиг.
        </Text>
        <Text>
          Новая точка: <strong>x' = a·x + c·y + tx</strong>, <strong>y' = b·x + d·y + ty</strong>.
        </Text>
        <Text>
          Список функций transform браузер <strong>перемножает в одну матрицу</strong>. Для 3D есть
          matrix3d() из 16 чисел.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.a { transform: translate(10px, 20px) scale(2); }
.b { transform: matrix(2, 0, 0, 2, 10, 20); }     /* то же самое */`}</CodeBlock>
        <CodeBlock>{`getComputedStyle(element).transform; // "matrix(2, 0, 0, 2, 10, 20)"`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssTransformMatrix: ArticleData = {
  id: "transform-matrix",
  title: "Матрица преобразования",
  links: [
    readAbout(
      "matrix()",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/matrix",
    ),
  ],
  Body,
};
