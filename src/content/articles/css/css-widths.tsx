import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>width</strong> задаёт <strong>желаемую</strong> ширину.
        </Text>
        <Text>
          <strong>max-width</strong> это <strong>верхняя граница</strong>: элемент не станет шире.
        </Text>
        <Text>
          <strong>min-width</strong> это <strong>нижняя граница</strong>: элемент не станет уже.
        </Text>
        <Text>
          <strong>Приоритет:</strong> max-width ограничивает width, а{" "}
          <strong>min-width сильнее обоих</strong>.
        </Text>
        <Text>
          <strong>Примечание:</strong> у flex-элементов min-width по умолчанию auto, из-за этого
          длинное содержимое не даёт им сжаться. Помогает min-width: 0.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.page {
   width: 100%;
   max-width: 960px;     /* не растягиваться на больших экранах */
}

.box {
   width: 500px;
   max-width: 300px;
   min-width: 400px;     /* итоговая ширина 400px */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssWidths: ArticleData = {
  id: "css-widths",
  title: "width, min-width и max-width",
  links: [
    readAbout("min-width", "https://developer.mozilla.org/ru/docs/Web/CSS/min-width"),
    readAbout("max-width", "https://developer.mozilla.org/ru/docs/Web/CSS/max-width"),
  ],
  Body,
};
