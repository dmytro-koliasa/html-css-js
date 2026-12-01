import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Скорость интерфейса:</strong> на больших списках и таблицах неудачный алгоритм
          замораживает страницу.
        </Text>
        <Text>
          <strong>Правильный выбор структуры:</strong> Map вместо поиска по массиву, Set для
          уникальности, очередь вместо постоянных сдвигов.
        </Text>
        <Text>
          <strong>Понимание инструментов:</strong> как устроены сравнение виртуального DOM,
          маршрутизация, кеширование, состояние.
        </Text>
        <Text>
          <strong>Мобильные устройства:</strong> мало памяти и слабый процессор, неэффективный код
          заметнее.
        </Text>
        <Text>
          <strong>Разработка:</strong> проще оценивать решения и находить узкие места.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const users = Array.from({ length: 5 }, (_, i) => ({ id: i, name: "u" + i }));

// поиск перебором: O(n) на каждый вызов
console.log(users.find((u) => u.id === 3).name);       // u3

// индекс по id: один раз O(n), затем O(1)
const byId = new Map(users.map((u) => [u.id, u]));
console.log(byId.get(3).name);                         // u3`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedWhyAlgorithms: ArticleData = {
  id: "why-algorithms",
  title: "Зачем фронтенду алгоритмы",
  links: [
    readAbout("производительность", "https://developer.mozilla.org/en-US/docs/Web/Performance"),
  ],
  Body,
};
