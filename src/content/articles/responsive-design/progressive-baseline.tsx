import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Baseline JPEG</strong> загружается и отображается <strong>сверху вниз</strong>.
        </Text>
        <Text>
          <strong>Progressive JPEG</strong> сначала показывается{" "}
          <strong>целиком в низком качестве</strong>, затем детали постепенно уточняются.
        </Text>
        <Text>
          <strong>Interlaced</strong> (PNG и GIF) это то же чересстрочное отображение: сначала
          грубое, потом полное изображение.
        </Text>
        <Text>
          <strong>Что выбирать:</strong> для больших фотографий <strong>progressive</strong> часто
          чуть меньше по размеру и приятнее при медленной сети. Для PNG чересстрочность обычно{" "}
          <strong>увеличивает</strong> файл, поэтому её включают редко. Мелкие картинки разницы не
          дают.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`cjpeg -progressive -quality 80 photo.ppm > photo.jpg`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignProgressiveBaseline: ArticleData = {
  id: "progressive-baseline",
  title: "Progressive, interlaced и baseline",
  links: [
    readAbout(
      "типы JPEG",
      "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types",
    ),
  ],
  Body,
};
