import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>:nth-child(n)</strong> считает <strong>всех соседей</strong> подряд, какими бы
          тегами они ни были.
        </Text>
        <Text>
          <strong>:nth-of-type(n)</strong> считает <strong>только соседей с тем же тегом</strong>.
        </Text>
        <Text>
          Классы на счёт не влияют: .item:nth-of-type(2) не означает «второй элемент с классом
          item».
        </Text>
        <Text>
          В скобках можно писать число, odd, even или формулу вида 3n+1. Нумерация с единицы.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<div>
   <h2>Заголовок</h2>
   <p>Первый</p>
   <p>Второй</p>
</div>`}</CodeBlock>
        <CodeBlock lang="css">{`p:nth-child(2) { }     /* «Первый»: он второй ребёнок */
p:nth-of-type(2) { }   /* «Второй»: он второй p */`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssNth: ArticleData = {
  id: "css-nth",
  title: "nth-child и nth-of-type",
  links: [
    readAbout(":nth-child()", "https://developer.mozilla.org/ru/docs/Web/CSS/:nth-child"),
    readAbout(":nth-of-type()", "https://developer.mozilla.org/ru/docs/Web/CSS/:nth-of-type"),
  ],
  Body,
};
