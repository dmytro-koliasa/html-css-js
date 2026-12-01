import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Цветовой профиль</strong> описывает,{" "}
          <strong>как числа цвета в файле соответствуют реальным цветам</strong>. Без него один и
          тот же файл на разных экранах выглядит по-разному.
        </Text>
        <Text>
          <strong>Для веба</strong> стандартом остаётся <strong>sRGB</strong>: его ожидают браузеры
          и большинство экранов.
        </Text>
        <Text>
          <strong>Wide gamut</strong> (например, Display P3) даёт более насыщенные цвета на
          современных экранах, но на остальных их преобразуют.
        </Text>
        <Text>
          <strong>Совет:</strong> перед экспортом конвертировать в sRGB. Встроенный профиль
          увеличивает размер файла, поэтому для sRGB его часто убирают.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.accent {
   color: rgb(255 0 0);                    /* sRGB */
   color: color(display-p3 1 0 0);         /* насыщеннее на P3-экранах */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignColorProfile: ArticleData = {
  id: "color-profile",
  title: "Цветовой профиль",
  links: [
    readAbout(
      "функцию color()",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color",
    ),
    readAbout("профили в web.dev", "https://web.dev/learn/images"),
  ],
  Body,
};
