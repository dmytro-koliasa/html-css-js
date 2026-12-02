import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>WAI</strong> (Web Accessibility Initiative) это{" "}
          <strong>инициатива W3C по доступности</strong>: она ведёт WCAG и <strong>WAI-ARIA</strong>{" "}
          и выпускает материалы для разработчиков.
        </Text>
        <Text>
          <strong>Landmark roles (ориентиры)</strong> обозначают{" "}
          <strong>крупные области страницы</strong>, между которыми скринридер позволяет быстро
          переключаться: <strong>banner</strong> (шапка сайта), <strong>navigation</strong>{" "}
          (навигация), <strong>main</strong> (основное), <strong>complementary</strong>{" "}
          (дополнение), <strong>contentinfo</strong> (подвал), <strong>search</strong> (поиск),{" "}
          <strong>form</strong> (форма), <strong>region</strong> (важный раздел с названием).
        </Text>
        <Text>
          <strong>Рекомендации:</strong> main один на страницу, несколько однотипных областей
          различают через <strong>aria-label</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<div role="banner">...</div>
<div role="navigation" aria-label="Основное меню">...</div>
<div role="main">...</div>
<div role="complementary">...</div>
<div role="contentinfo">...</div>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoWaiLandmarks: ArticleData = {
  id: "wai-landmarks",
  title: "WAI и ориентиры (Landmark Roles)",
  links: [
    readAbout("WAI", "https://www.w3.org/WAI/about/"),
    readAbout("ориентиры", "https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/"),
  ],
  Body,
};
