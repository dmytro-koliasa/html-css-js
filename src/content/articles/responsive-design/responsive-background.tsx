import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Размер:</strong> background-size: <strong>cover</strong> (заполнить) или{" "}
          <strong>contain</strong> (вписать).
        </Text>
        <Text>
          <strong>Разные картинки для экранов:</strong> переопределять{" "}
          <strong>background-image в media queries</strong>.
        </Text>
        <Text>
          <strong>Плотность пикселей:</strong> функция <strong>image-set()</strong> с дескрипторами
          1x, 2x или media (min-resolution).
        </Text>
        <Text>
          <strong>Важно:</strong> CSS-фон не имеет alt. Если картинка несёт смысл, лучше{" "}
          <strong>img или picture</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.hero {
   background-image: url("hero-small.jpg");
   background-size: cover;
   background-position: center;
}

@media (min-width: 1024px) {
   .hero {
      background-image: url("hero-large.jpg");
   }
}

.logo {
   background-image: image-set(url("logo.png") 1x, url("logo@2x.png") 2x);
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignResponsiveBackground: ArticleData = {
  id: "responsive-background",
  title: "Адаптивные фоновые изображения",
  links: [
    readAbout("image-set()", "https://developer.mozilla.org/en-US/docs/Web/CSS/image/image-set"),
  ],
  Body,
};
