import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Lossless (без потерь):</strong> данные после сжатия{" "}
          <strong>восстанавливаются точно</strong>, до пикселя. Вес снижается умеренно. Примеры:
          PNG, GIF, WebP lossless.
        </Text>
        <Text>
          <strong>Lossy (с потерями):</strong> часть информации, которую глаз почти не замечает,{" "}
          <strong>отбрасывается безвозвратно</strong>. Файл получается намного меньше. Примеры:
          JPEG, WebP lossy.
        </Text>
        <Text>
          <strong>Выбор:</strong> фото и сложные изображения лучше сжимать с потерями, логотипы,
          схемы и скриншоты без потерь. Повторное сохранение lossy-файла накапливает искажения,
          поэтому правки делают в исходнике.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`photo.jpg   quality 80   →  ~120 КБ  (lossy)
logo.png    без потерь   →  ~15 КБ   (lossless)`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignLossyLossless: ArticleData = {
  id: "lossy-lossless",
  title: "Сжатие с потерями и без",
  links: [
    readAbout(
      "типы сжатия",
      "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types",
    ),
  ],
  Body,
};
