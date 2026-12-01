import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>sticky</strong> ведёт себя как relative, пока при прокрутке не достигнет заданного
          порога, а затем <strong>«прилипает»</strong>.
        </Text>
        <Text>
          Прилипает относительно <strong>ближайшего прокручиваемого предка</strong> и только{" "}
          <strong>в пределах своего родителя</strong>.
        </Text>
        <Text>
          <strong>Почему не работает:</strong> не задан порог по нужной оси (для вертикальной
          прокрутки top или bottom); у предка overflow hidden, auto или scroll; родитель по высоте
          равен элементу; элемент растянут во flex или grid (нужен align-self: start).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.table-title {
   position: sticky;
   top: 0;
}

.sidebar {
   position: sticky;
   top: 16px;
   align-self: start;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssSticky: ArticleData = {
  id: "css-sticky",
  title: "position: sticky",
  links: [readAbout("position", "https://developer.mozilla.org/ru/docs/Web/CSS/position")],
  Body,
};
