import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Почему не в head:</strong> обычный скрипт{" "}
          <strong>останавливает разбор HTML</strong>, пока не загрузится и не выполнится. Страница
          не отрисовывается дальше, а чем больше файлов, тем больше задержка (в HTTP/1.1 к тому же
          ограничено число соединений).
        </Text>
        <Text>
          <strong>Что лучше:</strong> скрипты с <strong>defer</strong> (можно в head, не блокируют
          разбор) или <strong>перед закрывающим body</strong>. Независимые скрипты (аналитика){" "}
          <strong>async</strong>.
        </Text>
        <Text>
          <strong>CSS лучше подключать в head, а JS после:</strong> скрипты ждут загрузки стилей
          перед выполнением, а пользователь должен видеть оформленную страницу как можно раньше.
        </Text>
        <Text>
          <strong>Когда скрипт нужен в head:</strong> код, который должен выполниться{" "}
          <strong>до первой отрисовки</strong>: определение темы (чтобы не мигал светлый фон),
          небольшие инлайновые настройки, полифилы, критичные A/B-тесты.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<head>
   <link rel="stylesheet" href="/style.css">
   <script src="/app.js" defer></script>
   <script>
      // до отрисовки: тема без «мигания»
      if (localStorage.theme === "dark") document.documentElement.classList.add("dark");
   </script>
</head>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceScriptsInHead: ArticleData = {
  id: "scripts-in-head",
  title: "JavaScript в head и число файлов",
  links: [
    readAbout(
      "defer",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#defer",
    ),
  ],
  Body,
};
