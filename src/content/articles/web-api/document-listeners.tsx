import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Проблемы:</strong> обработчик срабатывает <strong>на всё событие страницы</strong>
          , нужна фильтрация по цели; лишняя работа на каждый клик или прокрутку; чужой
          stopPropagation мешает; в SPA легко повесить обработчик <strong>повторно</strong>.
        </Text>
        <Text>
          <strong>Утечка:</strong> обработчик на document <strong>живёт, пока жива страница</strong>
          . Если его вешают при каждом показе компонента и <strong>не снимают</strong>, они копятся
          и <strong>держат в замыкании удалённые элементы</strong>.
        </Text>
        <Text>
          <strong>Как избежать:</strong> снимать при уничтожении компонента, использовать{" "}
          <strong>AbortController</strong> (<strong>signal</strong>) или{" "}
          <strong>&#123; once: true &#125;</strong>, держать ссылку на функцию, не вешать повторно.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`let count = 0;

function mount() {
   const controller = new AbortController();
   document.addEventListener("keydown", () => count++, { signal: controller.signal });
   return () => controller.abort();            // очистка
}

const unmount = mount();
document.dispatchEvent(new KeyboardEvent("keydown"));
unmount();
document.dispatchEvent(new KeyboardEvent("keydown"));

console.log(count);                            // 1`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiDocumentListeners: ArticleData = {
  id: "document-listeners",
  title: "Обработчики на document и утечки памяти",
  links: [
    readAbout(
      "утечки памяти",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management",
    ),
  ],
  Body,
};
