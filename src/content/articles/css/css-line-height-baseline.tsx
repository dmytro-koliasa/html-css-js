import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>line-height</strong> это свойство, задающее <strong>высоту строки</strong>.
          Разница между ней и размером шрифта делится пополам сверху и снизу.
        </Text>
        <Text>
          <strong>Baseline (базовая линия)</strong> это{" "}
          <strong>воображаемая линия, на которой «стоят» буквы</strong>. Хвосты р, у, ф опускаются
          ниже неё. Это свойство шрифта, а не CSS.
        </Text>
        <Text>
          По базовой линии строчные элементы выравниваются по умолчанию (vertical-align: baseline).
        </Text>
        <Text>
          line-height лучше задавать <strong>числом без единиц</strong>: тогда потомки умножают его
          на свой размер шрифта.
        </Text>
        <Text>
          <strong>Примечание:</strong> картинка стоит на базовой линии, поэтому под ней остаётся
          зазор. Помогает display: block или vertical-align: middle.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`body {
   line-height: 1.5;          /* 16px шрифт дают строку 24px */
}

img {
   vertical-align: middle;    /* убирает зазор под картинкой */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssLineHeightBaseline: ArticleData = {
  id: "css-line-height-baseline",
  title: "line-height и baseline",
  links: [
    readAbout("line-height", "https://developer.mozilla.org/ru/docs/Web/CSS/line-height"),
    readAbout("vertical-align", "https://developer.mozilla.org/ru/docs/Web/CSS/vertical-align"),
  ],
  Body,
};
