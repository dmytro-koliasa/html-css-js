import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Проблема:</strong> для картинки из кеша событие{" "}
          <strong>load может сработать до того, как вы повесили обработчик</strong>, и вы его
          пропустите.
        </Text>
        <Text>
          <strong>Решение:</strong> ставить обработчик <strong>до присвоения src</strong> либо
          проверять <strong>img.complete</strong> вместе с <strong>naturalWidth</strong> и только
          потом ждать событие. Современный способ это <strong>img.decode()</strong>.
        </Text>
        <Text>
          <strong>Размер контейнера до загрузки:</strong> если у img не заданы width и height, место
          под него <strong>не резервируется</strong> (0 на 0 или размер alt-текста), и при загрузке{" "}
          <strong>страница смещается</strong>. Задавайте <strong>width и height</strong> в атрибутах
          или <strong>aspect-ratio</strong> в CSS.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<img src="photo.jpg" width="800" height="600" alt="Фото" style="aspect-ratio: 4 / 3">`}</CodeBlock>
        <CodeBlock>{`function whenLoaded(img) {
   if (img.complete && img.naturalWidth > 0) return Promise.resolve(img);
   return new Promise((resolve, reject) => {
      img.addEventListener("load", () => resolve(img), { once: true });
      img.addEventListener("error", reject, { once: true });
   });
}

const img = new Image();
img.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
whenLoaded(img).then((i) => console.log(i.naturalWidth));   // 1`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiImageLoadCache: ArticleData = {
  id: "image-load-cache",
  title: "Загрузка изображений из кеша",
  links: [
    readAbout(
      "HTMLImageElement",
      "https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement",
    ),
  ],
  Body,
};
