import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>longdesc</strong> это атрибут img со{" "}
          <strong>ссылкой на страницу с подробным описанием</strong> сложного изображения (графика,
          схемы).
        </Text>
        <Text>
          <strong>Он устарел</strong> и в HTML5 исключён: его почти не поддерживали браузеры и
          вспомогательные технологии.
        </Text>
        <Text>
          <strong>Что использовать вместо:</strong> <strong>aria-describedby</strong> на скрытый или
          видимый блок с описанием, обычную <strong>ссылку рядом</strong> с картинкой,{" "}
          <strong>details и summary</strong>, таблицу с данными.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<img src="chart.png" alt="Продажи по месяцам" aria-describedby="chart-desc">
<p id="chart-desc">Январь 10, февраль 15, март 25 тысяч.</p>

<details>
   <summary>Описание графика</summary>
   <p>Январь 10, февраль 15, март 25 тысяч.</p>
</details>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoLongdesc: ArticleData = {
  id: "longdesc",
  title: "Атрибут longdesc",
  links: [
    readAbout(
      "longdesc",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img",
    ),
  ],
  Body,
};
