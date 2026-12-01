import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>float</strong> сдвигает элемент <strong>влево или вправо</strong>, а строчное
          содержимое <strong>обтекает</strong> его.
        </Text>
        <Text>
          <strong>Создан для обтекания</strong> картинок текстом, как в газете. Долго использовался
          и для раскладки колонок, но сейчас для этого есть flex и grid.
        </Text>
        <Text>Плавающий элемент вынимается из обычного потока и ведёт себя как блочный.</Text>
        <Text>
          <strong>Родитель не учитывает высоту</strong> своих float и может «схлопнуться».
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`img {
   float: left;
   margin: 0 16px 8px 0;
}

h2 {
   clear: both;       /* начать ниже всех float */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssFloat: ArticleData = {
  id: "css-float",
  title: "Float",
  links: [readAbout("float", "https://developer.mozilla.org/ru/docs/Web/CSS/float")],
  Body,
};
