import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Плавно анимируется то, у чего есть <strong>промежуточные значения</strong>: числа, длины,
          цвета, трансформации.
        </Text>
        <Text>
          <strong>Дискретные</strong> свойства (например, font-family) переключаются скачком, без
          промежуточных значений.
        </Text>
        <Text>
          <strong>Дешёвые:</strong> transform и opacity. <strong>Дорогие:</strong> всё, что меняет
          раскладку (width, top) или перерисовку (box-shadow, background).
        </Text>
        <Text>
          <strong>FLIP</strong> это First, Last, Invert, Play: запомнить начальное положение,
          применить конечное, <strong>трансформацией вернуть</strong> элемент назад и анимировать
          трансформацию до нуля.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const first = card.getBoundingClientRect();
card.classList.add('moved');                 // Last
const last = card.getBoundingClientRect();

const dx = first.left - last.left;           // Invert
const dy = first.top - last.top;

card.animate(                                // Play
   [{ transform: \`translate(\${dx}px, \${dy}px)\` }, { transform: 'none' }],
   { duration: 300, easing: 'ease' }
);`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssAnimatablePropertiesFlip: ArticleData = {
  id: "animatable-properties-flip",
  title: "Анимируемые свойства и FLIP",
  links: [
    readAbout(
      "анимируемые свойства",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animated_properties",
    ),
    readAbout("технику FLIP", "https://aerotwist.com/blog/flip-your-animations/"),
  ],
  Body,
};
