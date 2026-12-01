import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          От <strong>самого сильного</strong> к самому слабому: <strong>1)</strong> объявления
          переходов (transition); <strong>2)</strong> !important браузера; <strong>3)</strong>{" "}
          !important пользователя; <strong>4)</strong> !important автора; <strong>5)</strong>{" "}
          анимации (@keyframes); <strong>6)</strong> обычные стили автора; <strong>7)</strong>{" "}
          обычные пользователя; <strong>8)</strong> обычные браузера.
        </Text>
        <Text>
          Реальные источники это браузер, пользователь и автор. <strong>Виртуальные</strong> это
          анимации и переходы: их значения создаёт сам браузер.
        </Text>
        <Text>
          Внутри одного источника сравниваются: контекст (Shadow DOM), стиль в атрибуте style,{" "}
          <strong>слои</strong>, специфичность, порядок.
        </Text>
        <Text>
          Для обычных объявлений <strong>стили вне слоёв сильнее слоёв</strong>, а поздний слой
          сильнее раннего. Для !important всё наоборот.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`@layer base, theme;

@layer theme { a { color: green; } }
@layer base  { a { color: red; } }   /* слабее: base объявлен первым */

a { color: blue; }                   /* вне слоёв: победит */`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssCascadeOrder: ArticleData = {
  id: "css-cascade-order",
  title: "Полный порядок каскада",
  links: [readAbout("каскад по спецификации", "https://www.w3.org/TR/css-cascade-5/")],
  Body,
};
