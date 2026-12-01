import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Замещаемый элемент</strong> это элемент, вместо которого выводится{" "}
          <strong>внешний объект</strong>. Его внутренним содержимым CSS страницы не управляет.
        </Text>
        <Text>
          Всегда: <strong>iframe, video, embed</strong>. При условиях: img, input type="image",
          canvas, object, audio с элементами управления.
        </Text>
        <Text>
          <strong>Поведение:</strong> часто есть собственные размеры и пропорции. Даже в строке им
          можно задать <strong>width и height</strong>.
        </Text>
        <Text>
          Вписать содержимое в заданные размеры помогают <strong>object-fit</strong> и{" "}
          <strong>object-position</strong>. ::before и ::after на img не работают.
        </Text>
        <Text>
          <strong>Не путать с категориями содержимого:</strong> embedded подключает внешний ресурс,
          interactive предназначено для действий пользователя (a с href, button, select).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`img {
   width: 200px;
   height: 200px;
   object-fit: cover;          /* обрезать, а не растягивать */
   object-position: top center;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const replacedElements: ArticleData = {
  id: "replaced-elements",
  title: "Замещаемые элементы",
  links: [
    readAbout(
      "замещаемые элементы",
      "https://developer.mozilla.org/ru/docs/Web/CSS/Replaced_element",
    ),
    readAbout(
      "категории содержимого",
      "https://developer.mozilla.org/ru/docs/Web/HTML/Content_categories",
    ),
  ],
  Body,
};
