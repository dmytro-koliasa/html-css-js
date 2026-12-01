import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Каждый элемент это прямоугольник из четырёх слоёв:{" "}
          <strong>content, padding, border, margin</strong> (изнутри наружу).
        </Text>
        <Text>
          <strong>content-box</strong> (по умолчанию): width задаёт{" "}
          <strong>только содержимое</strong>, padding и border добавляются сверху.
        </Text>
        <Text>
          <strong>border-box:</strong> width <strong>включает содержимое, padding и border</strong>.
          Такой расчёт удобнее, поэтому его часто включают всем элементам.
        </Text>
        <Text>
          margin в ширину не входит ни в одной модели. Исторически border-box напоминает модель
          старых IE в режиме совместимости.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.box {
   width: 200px;
   padding: 20px;
   border: 5px solid;
}
/* content-box: видимая ширина 250px */
/* border-box: видимая ширина 200px */`}</CodeBlock>
        <CodeBlock lang="css">{`*, *::before, *::after {
   box-sizing: border-box;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssBoxModel: ArticleData = {
  id: "css-box-model",
  title: "Блочная модель",
  links: [
    readAbout(
      "блочную модель",
      "https://developer.mozilla.org/ru/docs/Web/CSS/CSS_box_model/Introduction_to_the_CSS_box_model",
    ),
    readAbout("box-sizing", "https://developer.mozilla.org/ru/docs/Web/CSS/box-sizing"),
  ],
  Body,
};
