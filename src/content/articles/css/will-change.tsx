import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>will-change</strong> заранее сообщает браузеру,{" "}
          <strong>какое свойство будет меняться</strong>, чтобы тот подготовился.
        </Text>
        <Text>
          <strong>Когда:</strong> анимация уже тормозит, и измерения показывают, что подсказка
          помогает. Это крайняя мера.
        </Text>
        <Text>
          <strong>Когда не надо:</strong> «на всякий случай», на множестве элементов или постоянно:
          расходуется память.
        </Text>
        <Text>
          Лучше включать <strong>перед изменением и убирать после</strong>.
        </Text>
        <Text>
          <strong>Побочный эффект:</strong> некоторые значения создают контекст наложения и
          содержащий блок.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`card.addEventListener('mouseenter', () => {
   card.style.willChange = 'transform';
});

card.addEventListener('transitionend', () => {
   card.style.willChange = 'auto';
});`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssWillChange: ArticleData = {
  id: "will-change",
  title: "will-change",
  links: [readAbout("will-change", "https://developer.mozilla.org/ru/docs/Web/CSS/will-change")],
  Body,
};
