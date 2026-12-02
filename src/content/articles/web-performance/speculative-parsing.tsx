import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Speculative parsing (предзагрузчик)</strong>: пока основной разборщик{" "}
          <strong>заблокирован</strong> скриптом или стилями, браузер{" "}
          <strong>просматривает остаток HTML заранее</strong> и начинает скачивать найденные ресурсы
          (скрипты, стили, картинки).
        </Text>
        <Text>
          <strong>Ограничение:</strong> ресурсы, <strong>подключённые из JavaScript или CSS</strong>{" "}
          (например, фоновые картинки, динамически добавленные скрипты), ему недоступны, поэтому они
          находятся поздно.
        </Text>
        <Text>
          <strong>Приоритеты</strong> браузер назначает сам. Самый высокий у{" "}
          <strong>основного HTML</strong>, <strong>стилей, блокирующих отрисовку</strong>, и{" "}
          <strong>шрифтов</strong> (когда браузер их обнаружил). Высокий у{" "}
          <strong>блокирующих скриптов</strong> и картинок в области просмотра. Ниже у{" "}
          <strong>асинхронных скриптов</strong>, картинок вне экрана. Самый низкий у{" "}
          <strong>prefetch</strong>.
        </Text>
        <Text>
          <strong>Повлиять:</strong> атрибут <strong>fetchpriority</strong> (high, low, auto) и{" "}
          <strong>preload</strong>. Точные значения приоритетов можно посмотреть в колонке Priority
          вкладки <strong>Network</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<img src="hero.jpg" fetchpriority="high" alt="Главное изображение">
<img src="footer.jpg" fetchpriority="low" loading="lazy" alt="Подвал">`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceSpeculativeParsing: ArticleData = {
  id: "speculative-parsing",
  title: "Спекулятивный разбор и приоритеты ресурсов",
  links: [
    readAbout("preload scanner", "https://web.dev/articles/preload-scanner"),
    readAbout("приоритеты загрузки", "https://web.dev/articles/fetch-priority"),
  ],
  Body,
};
