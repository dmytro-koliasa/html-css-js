import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Каждый файл шрифта это отдельный запрос и десятки килобайт.</strong> Несколько
          семейств с разными начертаниями легко дают сотни килобайт.
        </Text>
        <Text>
          <strong>Текст не показывается</strong> или мигает, пока шрифты не загрузились (
          <strong>FOIT</strong> и <strong>FOUT</strong>), страница хуже по скорости и по сдвигам
          макета.
        </Text>
        <Text>
          <strong>Лишняя работа:</strong> разбор, отрисовка, память, особенно на слабых мобильных
          устройствах.
        </Text>
        <Text>
          <strong>Что делать:</strong> <strong>ограничить число</strong> семейств и весов;{" "}
          <strong>подмножества</strong> шрифта (только нужные символы, unicode-range);{" "}
          <strong>переменный шрифт</strong> вместо множества файлов; формат <strong>WOFF2</strong>;{" "}
          <strong>системные шрифты</strong> там, где дизайн это допускает; кеширование.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* вместо четырёх файлов (400, 500, 600, 700) один переменный */
@font-face {
   font-family: "Brand";
   src: url("brand-var.woff2") format("woff2");
   font-weight: 400 700;
   font-display: swap;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceTooManyFonts: ArticleData = {
  id: "too-many-fonts",
  title: "Почему много шрифтов вредно",
  links: [readAbout("шрифты и производительность", "https://web.dev/articles/font-best-practices")],
  Body,
};
