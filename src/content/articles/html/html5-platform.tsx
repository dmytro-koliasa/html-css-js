import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          В широком смысле <strong>HTML5 это набор веб-технологий</strong>: разметка HTML, стили CSS
          и JavaScript с браузерными API.
        </Text>
        <Text>
          <strong>Разметка:</strong> семантические элементы, новые поля форм.{" "}
          <strong>Мультимедиа и графика:</strong> video, audio, canvas, SVG, WebGL.
        </Text>
        <Text>
          <strong>Хранение и офлайн:</strong> Web Storage, IndexedDB, Service Worker.{" "}
          <strong>Связь:</strong> Fetch, WebSocket, Server-Sent Events.
        </Text>
        <Text>
          <strong>Производительность:</strong> Web Workers. <strong>Устройство:</strong> геолокация,
          камера и микрофон, касания.
        </Text>
        <Text>Часть этих API описана не в HTML, а в отдельных стандартах.</Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`localStorage.setItem('theme', 'dark');

navigator.geolocation.getCurrentPosition(({ coords }) => {
   console.log(coords.latitude, coords.longitude);
});

const worker = new Worker('worker.js');`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const html5Platform: ArticleData = {
  id: "html5-platform",
  title: "HTML5 как платформа",
  links: [readAbout("HTML5", "https://developer.mozilla.org/ru/docs/Glossary/HTML5")],
  Body,
};
