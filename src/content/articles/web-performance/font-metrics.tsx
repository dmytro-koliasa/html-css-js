import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Метрики шрифта</strong>: высота строчных и заглавных букв, <strong>ascent</strong>{" "}
          и <strong>descent</strong> (выносные части вверх и вниз), межстрочный зазор.
        </Text>
        <Text>
          <strong>x-height</strong> это высота строчной буквы «x».{" "}
          <strong>От неё зависит, насколько крупным кажется шрифт</strong> при одинаковом font-size:
          у шрифта с большой x-height строчные буквы выглядят больше.
        </Text>
        <Text>
          <strong>Проблема:</strong> у <strong>веб-шрифта и запасного шрифта разные метрики</strong>
          . При замене текст меняет размер и высоту строки, и блоки <strong>сдвигаются</strong>.
        </Text>
        <Text>
          <strong>Как справляться:</strong> <strong>font-size-adjust</strong>, а для запасного
          шрифта в @font-face дескрипторы <strong>size-adjust</strong>,{" "}
          <strong>ascent-override</strong>, <strong>descent-override</strong> и{" "}
          <strong>line-gap-override</strong>. Поддержка дескрипторов неполная, проверяйте её перед
          использованием.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`@font-face {
   font-family: "Brand Fallback";
   src: local("Arial");
   size-adjust: 105%;
   ascent-override: 90%;
   descent-override: 22%;
   line-gap-override: 0%;
}

body {
   font-family: "Brand", "Brand Fallback", sans-serif;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceFontMetrics: ArticleData = {
  id: "font-metrics",
  title: "Метрики шрифта и x-height",
  links: [
    readAbout(
      "size-adjust",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/size-adjust",
    ),
    readAbout(
      "font-size-adjust",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/font-size-adjust",
    ),
  ],
  Body,
};
