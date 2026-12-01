import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Shorthand</strong> это свойство, которое{" "}
          <strong>задаёт сразу несколько свойств</strong>: margin, padding, border, background,
          font, flex.
        </Text>
        <Text>
          У margin и padding значения идут <strong>по часовой стрелке</strong>: верх, право, низ,
          лево.
        </Text>
        <Text>
          <strong>Важно:</strong> всё, что не указано в сокращённой записи, обычно{" "}
          <strong>сбрасывается к начальному значению</strong>, даже если было задано раньше.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* сокращённо */
.box {
   margin: 10px 20px;
}

/* то же самое полностью */
.box {
   margin-top: 10px;
   margin-right: 20px;
   margin-bottom: 10px;
   margin-left: 20px;
}`}</CodeBlock>
        <CodeBlock lang="css">{`.title {
   font-weight: bold;
   font: 16px/1.4 sans-serif; /* font-weight снова normal */
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssShorthand: ArticleData = {
  id: "css-shorthand",
  title: "Сокращённые свойства",
  links: [
    readAbout(
      "сокращённые свойства",
      "https://developer.mozilla.org/ru/docs/Web/CSS/Shorthand_properties",
    ),
  ],
  Body,
};
