import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Визуальные:</strong> Squoosh (в браузере), ImageOptim, TinyPNG.
        </Text>
        <Text>
          <strong>Кодеки и консольные утилиты:</strong> mozjpeg и jpegoptim для JPEG, pngquant и
          oxipng для PNG, cwebp для WebP, <strong>SVGO</strong> для SVG.
        </Text>
        <Text>
          <strong>В сборке и на сервере:</strong> библиотека <strong>sharp</strong>, плагины для
          Vite и webpack, image-CDN, которые отдают нужный формат и размер.
        </Text>
        <Text>
          <strong>Проверка:</strong> Lighthouse и вкладка Network в DevTools покажут тяжёлые файлы.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`npx svgo icon.svg
npx sharp-cli -i photo.jpg -o photo.webp`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignImageTools: ArticleData = {
  id: "image-tools",
  title: "Инструменты оптимизации изображений",
  links: [readAbout("инструменты", "https://web.dev/learn/images")],
  Body,
};
