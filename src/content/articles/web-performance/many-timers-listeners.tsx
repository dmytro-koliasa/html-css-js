import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>1000 вызовов setTimeout:</strong> каждый таймер занимает <strong>память</strong> и
          место в очереди. Если они срабатывают одновременно, их колбэки выполняются{" "}
          <strong>подряд в одном потоке</strong> и создают <strong>длинную задачу</strong>, страница
          не отвечает. Минимальная задержка вложенных таймеров ограничена (около 4 мс), а в фоновых
          вкладках таймеры <strong>замедляются</strong>.
        </Text>
        <Text>
          <strong>Что делать:</strong> один таймер и <strong>очередь задач</strong>,{" "}
          <strong>requestAnimationFrame</strong> для анимации, <strong>requestIdleCallback</strong>{" "}
          для некритичной работы, всегда <strong>clearTimeout</strong>.
        </Text>
        <Text>
          <strong>10 000 обработчиков событий:</strong> много памяти,{" "}
          <strong>медленная инициализация</strong>, сложная сборка мусора,{" "}
          <strong>забытые обработчики</strong> удалённых элементов дают утечки. На{" "}
          <strong>мобильных устройствах</strong> с малой памятью и слабым процессором это заметно
          сильнее. Решение: <strong>делегирование</strong>, один обработчик на контейнер.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: update вымышленная
// плохо: 1000 таймеров
for (let i = 0; i < 1000; i++) {
   setTimeout(() => update(i), 100);
}

// лучше: один таймер и один проход
setTimeout(() => {
   for (let i = 0; i < 1000; i++) update(i);
}, 100);`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceManyTimersListeners: ArticleData = {
  id: "many-timers-listeners",
  title: "Тысячи таймеров и обработчиков",
  links: [
    readAbout("setTimeout", "https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout"),
    readAbout(
      "делегирование событий",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling#event_delegation",
    ),
  ],
  Body,
};
