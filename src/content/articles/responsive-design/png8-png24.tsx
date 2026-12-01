import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>PNG8</strong> использует <strong>палитру до 256 цветов</strong>. Плюсы: маленький
          файл, подходит для простой графики. Минусы: градиенты и фото получаются ступенчатыми, а
          прозрачность в старых вариантах ограничена.
        </Text>
        <Text>
          <strong>PNG24</strong> хранит <strong>24 бита на пиксель</strong> (миллионы цветов).
          Плюсы: точные цвета и градиенты. Минусы: файл больше.
        </Text>
        <Text>
          <strong>PNG32</strong> это PNG24 с <strong>альфа-каналом</strong> для плавной
          полупрозрачности.
        </Text>
        <Text>
          <strong>Выбор:</strong> простые иконки и логотипы с малым числом цветов можно сделать
          PNG8. Остальное PNG24 или, лучше, WebP и SVG.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`pngquant --quality=65-80 --colors 256 logo.png   # в PNG8`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignPng8Png24: ArticleData = {
  id: "png8-png24",
  title: "PNG8 и PNG24",
  links: [
    readAbout(
      "формат PNG",
      "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types",
    ),
  ],
  Body,
};
