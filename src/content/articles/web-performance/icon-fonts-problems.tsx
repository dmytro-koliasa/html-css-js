import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Unicode:</strong> иконки обычно кладут в <strong>частную область (PUA)</strong>,
          символы без смысла. Скринридеры могут читать их как непонятные знаки или{" "}
          <strong>молчать</strong>, поэтому для доступности нужны aria-hidden и текстовая подпись.
        </Text>
        <Text>
          <strong>Эмодзи и лигатуры:</strong> система может <strong>подменить</strong> символ
          собственным эмодзи.
        </Text>
        <Text>
          <strong>Загрузка:</strong> пока шрифт грузится, видны <strong>пустые квадраты</strong> или{" "}
          <strong>невидимый текст</strong>, а если шрифт не загрузился, иконок нет вовсе.
        </Text>
        <Text>
          <strong>Отрисовка:</strong> сглаживание текста даёт <strong>размытые края</strong>, трудно
          выровнять по базовой линии, <strong>один цвет</strong>.
        </Text>
        <Text>
          <strong>Вес:</strong> файл шрифта содержит все иконки набора, даже если нужны две.
        </Text>
        <Text>
          <strong>Сейчас</strong> лучше <strong>SVG</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- иконка из шрифта: нужна подпись для доступности -->
<button>
   <i class="icon icon-trash" aria-hidden="true"></i>
   <span class="visually-hidden">Удалить</span>
</button>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceIconFontsProblems: ArticleData = {
  id: "icon-fonts-problems",
  title: "Проблемы иконочных шрифтов",
  links: [
    readAbout(
      "доступность иконок",
      "https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html",
    ),
  ],
  Body,
};
