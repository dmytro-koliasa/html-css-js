import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>PNG:</strong> сжатие <strong>без потерь</strong>, полная прозрачность, чёткие
          края. Подходит для логотипов, интерфейса, скриншотов.
        </Text>
        <Text>
          <strong>JPEG:</strong> сжатие <strong>с потерями</strong>, нет прозрачности,{" "}
          <strong>отлично подходит для фотографий</strong> и плавных градиентов. Текст и резкие
          линии портит.
        </Text>
        <Text>
          <strong>GIF:</strong> до <strong>256 цветов</strong>, анимация, прозрачность без
          полутонов. Для анимации сейчас лучше видео или WebP.
        </Text>
        <Text>
          <strong>Индексированная палитра</strong> хранит ограниченный набор цветов (до 256), а
          пиксели ссылаются на номера в палитре. Файл меньше, но цвета ограничены.{" "}
          <strong>Неиндексированная</strong> (truecolor) хранит цвет каждого пикселя полностью, это
          миллионы оттенков.
        </Text>
        <Text>
          <strong>Выбор по задаче:</strong> фото JPEG или WebP, графика и интерфейс PNG или SVG,
          простая анимация видео или WebP.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<img src="photo.jpg" alt="Фото">      <!-- фотография -->
<img src="logo.png" alt="Логотип">    <!-- графика с прозрачностью -->`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignImageFormats: ArticleData = {
  id: "image-formats",
  title: "Форматы PNG, JPEG и GIF",
  links: [
    readAbout(
      "форматы изображений",
      "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types",
    ),
  ],
  Body,
};
