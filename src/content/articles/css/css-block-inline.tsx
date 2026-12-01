import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>block</strong> начинается с новой строки и по умолчанию{" "}
          <strong>занимает всю доступную ширину</strong>. Принимает width, height и все отступы.
        </Text>
        <Text>
          <strong>inline</strong> идёт <strong>внутри строки</strong>. width и height не действуют,
          а вертикальные margin не сдвигают соседей (кроме замещаемых элементов вроде img).
        </Text>
        <Text>
          <strong>inline-block</strong> стоит в строке, как inline, но{" "}
          <strong>принимает размеры и отступы</strong>, как block.
        </Text>
        <Text>
          <strong>Блок внутри строчного:</strong> в CSS это возможно, строчный блок разрывается
          вокруг него. В HTML4 так писать было нельзя; в HTML5 это зависит от элемента: a может
          оборачивать div там, где сам div разрешён (но не внутри p), а span не может.
        </Text>
        <Text>
          Между inline-block элементами виден <strong>пробел из разметки</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`span {
   width: 200px;          /* не работает */
}

.button {
   display: inline-block;
   width: 200px;          /* работает */
}`}</CodeBlock>
        <CodeBlock lang="html">{`<a href="/news">
   <div>Заголовок</div>
   <div>Краткое описание</div>
</a>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssBlockInline: ArticleData = {
  id: "css-block-inline",
  title: "block, inline и inline-block",
  links: [
    readAbout("display", "https://developer.mozilla.org/ru/docs/Web/CSS/display"),
    readAbout(
      "категории содержимого",
      "https://developer.mozilla.org/ru/docs/Web/HTML/Content_categories",
    ),
  ],
  Body,
};
