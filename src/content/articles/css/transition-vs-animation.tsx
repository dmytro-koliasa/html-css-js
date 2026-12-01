import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>transition</strong> плавно переходит <strong>из старого значения в новое</strong>,
          когда оно меняется (hover, смена класса).
        </Text>
        <Text>
          <strong>animation</strong> с <strong>@keyframes</strong> запускается сама, имеет{" "}
          <strong>любое число шагов</strong>, может повторяться, идти в обратную сторону и вставать
          на паузу.
        </Text>
        <Text>
          <strong>transition не умеет</strong> промежуточные кадры и повторы; ему нужно изменение
          значения.
        </Text>
        <Text>
          <strong>Easing</strong> это функция, задающая{" "}
          <strong>изменение скорости во времени</strong>: linear, ease, ease-in-out, cubic-bezier(),
          steps().
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.button {
   transition: background-color 0.3s ease;
}
.button:hover {
   background-color: gold;
}

@keyframes pulse {
   50% { transform: scale(1.1); }
}
.badge {
   animation: pulse 1s ease-in-out infinite;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssTransitionVsAnimation: ArticleData = {
  id: "transition-vs-animation",
  title: "transition, animation и easing",
  links: [
    readAbout("transition", "https://developer.mozilla.org/ru/docs/Web/CSS/transition"),
    readAbout("animation", "https://developer.mozilla.org/ru/docs/Web/CSS/animation"),
    readAbout(
      "функции плавности",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function",
    ),
  ],
  Body,
};
