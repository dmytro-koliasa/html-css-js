import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Выбор «любимой» методологии личный. Ниже слабые стороны на примере <strong>БЭМ</strong>.
        </Text>
        <Text>
          <strong>Длинные имена</strong> классов, разметка выглядит громоздко.
        </Text>
        <Text>
          <strong>Дисциплина:</strong> правила держатся только на договорённости, без линтера их
          нарушают.
        </Text>
        <Text>
          <strong>Структура:</strong> трудно решить, где новый блок, а где элемент; элемент нельзя
          просто перенести в другой блок.
        </Text>
        <Text>
          <strong>Глобальные стили</strong> остаются глобальными: изоляция только за счёт имён.
        </Text>
        <Text>
          У utility-first свой минус: перегруженный классами HTML и необходимость запоминать их.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<ul class="product-list product-list_view_compact">
   <li class="product-list__item product-list__item_state_active"></li>
</ul>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssMethodologyCons: ArticleData = {
  id: "css-methodology-cons",
  title: "Недостатки методологий",
  links: [readAbout("БЭМ", "https://ru.bem.info/methodology/")],
  Body,
};
