import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>У них много общего:</strong> поисковый робот похож на{" "}
          <strong>пользователя без мыши и без глаз</strong>: видит только структуру и текст.
        </Text>
        <Text>
          <strong>Что помогает обоим:</strong> <strong>семантическая разметка</strong> и заголовки
          по порядку, <strong>alt у картинок</strong>, понятные тексты ссылок,{" "}
          <strong>подписи и расшифровки к видео</strong>, осмысленный title, быстрая и адаптивная
          страница, порядок в DOM.
        </Text>
        <Text>
          <strong>Различия:</strong> доступность про удобство людей, SEO про позиции в поиске.
          Хорошая доступность <strong>не гарантирует</strong> позиции, но убирает общие технические
          ошибки.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<a href="/prices">Цены на ремонт</a>      <!-- понятный текст ссылки -->
<a href="/prices">Читать далее</a>        <!-- бесполезно и людям, и роботам -->`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoA11yAndSeo: ArticleData = {
  id: "a11y-and-seo",
  title: "Доступность и SEO",
  links: [
    readAbout(
      "основы SEO от Google",
      "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    ),
  ],
  Body,
};
