import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>event.currentTarget</strong> это элемент,{" "}
          <strong>на котором висит обработчик</strong>. В обычной функции <strong>this</strong>{" "}
          равен ему.
        </Text>
        <Text>
          <strong>event.target</strong> это элемент, <strong>на котором событие произошло</strong>{" "}
          (самый глубокий). При всплытии они могут различаться.
        </Text>
        <Text>
          <strong>В стрелочной функции this другой</strong>: это this внешнего кода, поэтому для
          элемента используйте event.currentTarget.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<div id="box"><button id="btn">OK</button></div>`}</CodeBlock>
        <CodeBlock>{`const box = document.getElementById("box");
const info = [];

box.addEventListener("click", function (event) {
   info.push(this === box, this === event.currentTarget, event.target.id);
});

document.getElementById("btn").click();
console.log(info);                             // [true,true,"btn"]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiEventThisTarget: ArticleData = {
  id: "event-this-target",
  title: "this и target в обработчике события",
  links: [
    readAbout(
      "currentTarget",
      "https://developer.mozilla.org/en-US/docs/Web/API/Event/currentTarget",
    ),
  ],
  Body,
};
