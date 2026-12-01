import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>CSS:</strong> простой декларативный код без библиотек; анимации transform и
          opacity браузер может выполнять <strong>вне основного потока</strong>.
        </Text>
        <Text>
          <strong>Минусы CSS:</strong> сложно управлять на лету, строить длинные цепочки и физику,
          значения заданы заранее.
        </Text>
        <Text>
          <strong>JavaScript:</strong> полный контроль (пауза, разворот, зависимость от ввода и
          данных).
        </Text>
        <Text>
          <strong>Минусы JS:</strong> больше кода, и тяжёлые задачи в основном потоке вызывают
          рывки.
        </Text>
        <Text>
          <strong>Web Animations API</strong> совмещает управление из JS с оптимизациями браузера.
          Для кадров в JS используют <strong>requestAnimationFrame</strong>, а не setInterval.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const animation = box.animate(
   [{ transform: 'translateX(0)' }, { transform: 'translateX(200px)' }],
   { duration: 500, easing: 'ease-out' }
);

animation.pause();`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssVsJsAnimation: ArticleData = {
  id: "css-vs-js-animation",
  title: "Анимации на CSS и на JavaScript",
  links: [
    readAbout(
      "производительность анимаций",
      "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/CSS_JavaScript_animation_performance",
    ),
    readAbout(
      "Web Animations API",
      "https://developer.mozilla.org/ru/docs/Web/API/Web_Animations_API",
    ),
  ],
  Body,
};
