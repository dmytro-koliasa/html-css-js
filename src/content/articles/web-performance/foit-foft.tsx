import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>FOIT</strong> (Flash of Invisible Text): <strong>текст невидим</strong>, пока
          шрифт загружается. Браузеры скрывают его на время (до нескольких секунд).
        </Text>
        <Text>
          <strong>FOUT</strong> (Flash of Unstyled Text): сначала виден{" "}
          <strong>запасной шрифт</strong>, затем он <strong>заменяется</strong> на веб-шрифт. Текст
          читается сразу, но заметен скачок.
        </Text>
        <Text>
          <strong>FOFT</strong> (Flash of Faux Text): сначала грузится{" "}
          <strong>основное начертание</strong>, а полужирный и курсив <strong>синтезируются</strong>{" "}
          браузером, потом заменяются настоящими. Подход с поэтапной загрузкой.
        </Text>
        <Text>
          <strong>Проблемы:</strong> невидимый текст мешает читать, а смена шрифта сдвигает макет
          (layout shift). <strong>Синтезированный</strong> («faux») шрифт выглядит хуже настоящего.
        </Text>
        <Text>
          <strong>Смягчить:</strong> font-display: swap или optional, preload, подбор запасного
          шрифта с похожими метриками.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`body {
   font-family: "Brand", Georgia, serif;   /* запасной шрифт виден при FOUT */
}

@font-face {
   font-family: "Brand";
   src: url("brand.woff2") format("woff2");
   font-display: swap;                     /* FOUT вместо FOIT */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceFoitFoft: ArticleData = {
  id: "foit-foft",
  title: "FOIT, FOUT и FOFT",
  links: [readAbout("загрузка шрифтов", "https://web.dev/articles/optimize-webfont-loading")],
  Body,
};
