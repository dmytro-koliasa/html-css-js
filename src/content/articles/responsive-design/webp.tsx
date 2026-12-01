import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>WebP</strong> это формат изображений от Google.
        </Text>
        <Text>
          <strong>Lossy:</strong> сжатие с потерями, как у JPEG, но обычно{" "}
          <strong>меньше по размеру</strong> при похожем качестве.
        </Text>
        <Text>
          <strong>Lossless:</strong> сжатие без потерь, как у PNG, тоже обычно меньше.
        </Text>
        <Text>
          <strong>Дополнительно:</strong> прозрачность в обоих режимах и анимация.
        </Text>
        <Text>
          <strong>Поддержка:</strong> все современные браузеры (Chrome, Firefox, Safari, Edge). Для
          самых старых оставляют запасной вариант через picture.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<picture>
   <source srcset="photo.webp" type="image/webp">
   <img src="photo.jpg" alt="Фото">
</picture>`}</CodeBlock>
        <CodeBlock lang="bash">{`cwebp -q 80 photo.jpg -o photo.webp        # с потерями
cwebp -lossless logo.png -o logo.webp      # без потерь`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignWebp: ArticleData = {
  id: "webp",
  title: "WebP",
  links: [
    readAbout(
      "WebP",
      "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types",
    ),
    readAbout("поддержка WebP", "https://caniuse.com/webp"),
  ],
  Body,
};
