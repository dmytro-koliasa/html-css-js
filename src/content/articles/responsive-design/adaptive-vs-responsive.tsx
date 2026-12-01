import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>MDN</strong> считает «адаптивный» и «отзывчивый» дизайн{" "}
          <strong>одним подходом</strong>: страница подстраивается под размер экрана.
        </Text>
        <Text>
          <strong>В профессиональной среде</strong> различают:{" "}
          <strong>адаптивный (adaptive)</strong>: несколько заранее заданных макетов (обычно с
          фиксированной шириной), между которыми сайт переключается при определённой ширине экрана.
        </Text>
        <Text>
          <strong>Отзывчивый (responsive)</strong>: один гибкий макет, который плавно подстраивается
          под любую ширину (процентные размеры, flex, grid, media queries).
        </Text>
        <Text>
          <strong>Когда адаптивный:</strong> точно известны устройства, нужен полный контроль над
          видом, например у встроенных систем или сайтов с жёсткой сеткой.
        </Text>
        <Text>
          <strong>Когда отзывчивый:</strong> почти всегда, особенно для публичных сайтов с
          неизвестными устройствами и окнами.
        </Text>
        <Text>
          Граница между терминами <strong>условная</strong>: в русском языке «адаптивный» часто
          означает то же самое, что «responsive».
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* адаптивный: фиксированные макеты */
.page { width: 320px; }
@media (min-width: 768px)  { .page { width: 720px; } }
@media (min-width: 1200px) { .page { width: 1140px; } }

/* отзывчивый: гибкий макет */
.page {
   width: 100%;
   max-width: 1140px;
   margin-inline: auto;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignAdaptiveVsResponsive: ArticleData = {
  id: "adaptive-vs-responsive",
  title: "Адаптивный и отзывчивый дизайн",
  links: [
    readAbout(
      "адаптивный дизайн",
      "https://developer.mozilla.org/ru/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
    ),
  ],
  Body,
};
