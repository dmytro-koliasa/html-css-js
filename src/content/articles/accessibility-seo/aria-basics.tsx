import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>ARIA</strong> (Accessible Rich Internet Applications) это набор{" "}
          <strong>атрибутов, которые описывают смысл и состояние элементов</strong> вспомогательным
          технологиям: <strong>роли</strong> (role), <strong>свойства</strong> (aria-label) и{" "}
          <strong>состояния</strong> (aria-expanded).
        </Text>
        <Text>
          <strong>Связь со скринридерами:</strong> браузер строит{" "}
          <strong>дерево доступности</strong> и передаёт его вспомогательным технологиям. ARIA
          меняет это дерево, а не поведение элемента:{" "}
          <strong>клавиатуру и фокус нужно реализовать самому</strong>.
        </Text>
        <Text>
          <strong>Виджеты:</strong> tablist, dialog, menu, combobox, slider, tree, tooltip,
          progressbar.
        </Text>
        <Text>
          <strong>Как сделать сайт доступным:</strong> сначала <strong>нативные элементы</strong>,
          ARIA только там, где их не хватает. «Нет ARIA лучше, чем плохой ARIA».
        </Text>
        <Text>
          <strong>Восстановить смысл input:</strong> если пришлось сделать флажок из div, добавляют
          role, состояние и фокус, но проще оставить настоящий input.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<div role="checkbox" aria-checked="false" tabindex="0">Согласен</div>

<button aria-expanded="false" aria-controls="menu">Меню</button>
<ul id="menu" hidden>...</ul>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoAriaBasics: ArticleData = {
  id: "aria-basics",
  title: "ARIA",
  links: [
    readAbout("ARIA", "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA"),
    readAbout("шаблоны виджетов", "https://www.w3.org/WAI/ARIA/apg/patterns/"),
  ],
  Body,
};
