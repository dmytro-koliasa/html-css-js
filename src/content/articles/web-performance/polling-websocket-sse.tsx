import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Long-polling:</strong> клиент шлёт запрос, а сервер{" "}
          <strong>держит его открытым, пока не появятся данные</strong>, отвечает, и клиент сразу
          делает новый. Работает везде, но создаёт{" "}
          <strong>много запросов и лишние заголовки</strong>.
        </Text>
        <Text>
          <strong>Server-Sent Events:</strong> <strong>один постоянный HTTP-запрос</strong>, по
          которому сервер <strong>присылает события клиенту</strong>. <strong>Односторонняя</strong>{" "}
          связь, <strong>автоматическое переподключение</strong>, текстовый формат, интерфейс{" "}
          <strong>EventSource</strong>.
        </Text>
        <Text>
          <strong>WebSocket:</strong> <strong>постоянное двустороннее соединение</strong>: обе
          стороны отправляют данные в любой момент, поддерживается бинарный формат. Низкие накладные
          расходы, но <strong>переподключение нужно писать самому</strong>, а прокси и
          балансировщики могут быть проблемой.
        </Text>
        <Text>
          <strong>Выбор:</strong> SSE для уведомлений и лент, WebSocket для чатов и игр,
          long-polling как запасной вариант.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: нужны серверы
const events = new EventSource("/events");
events.onmessage = (e) => console.log("SSE:", e.data);

const socket = new WebSocket("wss://example.com/chat");
socket.onopen = () => socket.send("привет");
socket.onmessage = (e) => console.log("WS:", e.data);`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformancePollingWebsocketSse: ArticleData = {
  id: "polling-websocket-sse",
  title: "Long-Polling, WebSocket и Server-Sent Events",
  links: [
    readAbout("WebSocket", "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"),
    readAbout(
      "Server-sent events",
      "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events",
    ),
  ],
  Body,
};
