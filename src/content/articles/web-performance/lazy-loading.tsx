import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Lazy loading</strong> это <strong>загрузка ресурса только когда он нужен</strong>,
          например когда картинка приближается к экрану.
        </Text>
        <Text>
          <strong>Приёмы:</strong> атрибут <strong>loading="lazy"</strong> у img и iframe,{" "}
          <strong>IntersectionObserver</strong>, <strong>динамический import()</strong> и разбиение
          по маршрутам, загрузка скриптов по действию пользователя.
        </Text>
        <Text>
          <strong>Плюсы:</strong> меньше данных и <strong>быстрая первая загрузка</strong>, экономия
          трафика.
        </Text>
        <Text>
          <strong>Минусы:</strong> возможна <strong>задержка появления</strong> при прокрутке,{" "}
          <strong>сдвиги макета</strong> без заданных размеров, зависимость от JavaScript в части
          способов. <strong>Нельзя</strong> лениво грузить главное изображение первого экрана.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<img src="photo.jpg" width="600" height="400" loading="lazy" alt="Фото">
<iframe src="https://example.com/video" loading="lazy"></iframe>`}</CodeBlock>
        <CodeBlock>{`// skip: нужна страница
const observer = new IntersectionObserver((entries) => {
   entries.forEach((entry) => {
      if (entry.isIntersecting) {
         entry.target.src = entry.target.dataset.src;
         observer.unobserve(entry.target);
      }
   });
});

document.querySelectorAll("img[data-src]").forEach((img) => observer.observe(img));`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceLazyLoading: ArticleData = {
  id: "lazy-loading",
  title: "Ленивая загрузка",
  links: [
    readAbout(
      "ленивая загрузка",
      "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Lazy_loading",
    ),
    readAbout(
      "ленивая загрузка картинок",
      "https://web.dev/articles/browser-level-image-lazy-loading",
    ),
  ],
  Body,
};
