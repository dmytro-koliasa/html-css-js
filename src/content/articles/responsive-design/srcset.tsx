import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>srcset</strong> перечисляет <strong>варианты одной картинки</strong>, а{" "}
          <strong>браузер выбирает</strong> подходящий. Экономит трафик: телефон не качает огромный
          файл.
        </Text>
        <Text>
          <strong>Дескрипторы:</strong> <strong>w</strong> (ширина файла в пикселях) или{" "}
          <strong>x</strong> (плотность). Смешивать их нельзя.
        </Text>
        <Text>
          <strong>sizes</strong> сообщает, <strong>какую ширину займёт картинка</strong> в
          раскладке. Это нужно, потому что браузер выбирает файл <strong>до загрузки CSS</strong>.
        </Text>
        <Text>
          <strong>Как выбирает браузер:</strong> по sizes находит ширину слота, умножает её на
          плотность экрана и берёт ближайший подходящий файл. Выбор остаётся за браузером: он может
          учесть и трафик, и уже загруженные файлы.
        </Text>
        <Text>
          <strong>src</strong> остаётся запасным вариантом.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<img
   src="photo-800.jpg"
   srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1600.jpg 1600w"
   sizes="(min-width: 1024px) 50vw, 100vw"
   width="800" height="600" alt="Фото">`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignSrcset: ArticleData = {
  id: "srcset",
  title: "srcset и sizes",
  links: [
    readAbout(
      "адаптивные изображения",
      "https://developer.mozilla.org/ru/docs/Web/HTML/Guides/Responsive_images",
    ),
    readAbout("srcset", "https://developer.mozilla.org/ru/docs/Web/HTML/Reference/Elements/img"),
    readAbout("srcset в стандарте", "https://html.spec.whatwg.org/multipage/images.html"),
  ],
  Body,
};
