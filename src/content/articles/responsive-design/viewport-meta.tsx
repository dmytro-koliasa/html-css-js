import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Проблема:</strong> некоторые мобильные браузеры рисуют страницу в{" "}
          <strong>широком виртуальном окне</strong> (обычно около 980px) и уменьшают её, чтобы
          старые сайты помещались целиком. Для адаптивной вёрстки это не подходит.
        </Text>
        <Text>
          <strong>Решение:</strong> <strong>meta viewport</strong> говорит браузеру,{" "}
          <strong>какой ширины делать layout viewport</strong> и какое соотношение с шириной
          устройства.
        </Text>
        <Text>
          <strong>Без этого тега</strong> страница выглядит уменьшенной, а @media (max-width)
          срабатывают по большой виртуальной ширине.
        </Text>
        <Text>
          <strong>Расположение:</strong> внутри <strong>head</strong>, лучше раньше стилей.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<head>
   <meta charset="utf-8">
   <meta name="viewport" content="width=device-width, initial-scale=1">
   <title>Страница</title>
</head>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignViewportMeta: ArticleData = {
  id: "viewport-meta",
  title: "Зачем нужен meta viewport",
  links: [
    readAbout(
      "viewport meta",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport",
    ),
  ],
  Body,
};
