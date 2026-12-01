import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>hgroup</strong> объединяет <strong>заголовок и связанный с ним текст</strong>:
          подзаголовок, слоган, пометку.
        </Text>
        <Text>
          Внутри <strong>ровно один заголовок h1–h6</strong>, а до и после него любое количество p.
        </Text>
        <Text>
          Подзаголовок в p <strong>не попадает в структуру заголовков</strong>, в отличие от второго
          h-тега.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<hgroup>
   <h1>Дюна</h1>
   <p>Роман Фрэнка Герберта</p>
</hgroup>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const hgroup: ArticleData = {
  id: "hgroup",
  title: "hgroup",
  links: [readAbout("hgroup", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/hgroup")],
  Body,
};
