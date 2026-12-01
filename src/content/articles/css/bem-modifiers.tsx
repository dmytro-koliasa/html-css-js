import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Элементов элементов не бывает:</strong> имя не должно выглядеть как
          block__elem1__elem2. В DOM элементы могут быть вложены, но в имени все относятся к блоку.
        </Text>
        <Text>
          <strong>Модификатора модификатора нет.</strong> Есть имя модификатора и его{" "}
          <strong>значение</strong>: button_size_big.
        </Text>
        <Text>
          Модификатор ставят <strong>на блок или на элемент</strong>, и только{" "}
          <strong>вместе с основным классом</strong>.
        </Text>
        <Text>Если от модификатора блока зависит вид элемента, пишут вложенный селектор.</Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- плохо -->
<div class="card__header__title"></div>

<!-- хорошо -->
<div class="card card_theme_dark">
   <div class="card__header">
      <h2 class="card__title card__title_size_small">Название</h2>
   </div>
</div>`}</CodeBlock>
        <CodeBlock lang="css">{`.card_theme_dark .card__title {
   color: white;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssBemModifiers: ArticleData = {
  id: "bem-modifiers",
  title: "БЭМ: вложенность и модификаторы",
  links: [readAbout("соглашение по именованию", "https://ru.bem.info/methodology/quick-start/")],
  Body,
};
