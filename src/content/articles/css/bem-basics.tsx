import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>БЭМ</strong> расшифровывается как <strong>Блок, Элемент, Модификатор</strong>.
        </Text>
        <Text>
          <strong>Блок</strong> это самостоятельный, повторно используемый компонент: menu, button.
        </Text>
        <Text>
          <strong>Элемент</strong> это часть блока, не имеющая смысла отдельно от него: menu__item.
        </Text>
        <Text>
          <strong>Модификатор</strong> задаёт <strong>вид, состояние или поведение</strong> блока
          или элемента: button_disabled, button_size_big.
        </Text>
        <Text>
          <strong>Нотация</strong> это соглашение, как из названий составить имя класса. В
          классической: block-name__elem-name_mod-name_mod-val.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<ul class="menu menu_theme_dark">
   <li class="menu__item menu__item_active">Главная</li>
   <li class="menu__item">Блог</li>
</ul>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssBemBasics: ArticleData = {
  id: "bem-basics",
  title: "БЭМ: блок, элемент, модификатор",
  links: [
    readAbout("ключевые понятия БЭМ", "https://ru.bem.info/methodology/key-concepts/"),
    readAbout("соглашение по именованию", "https://ru.bem.info/methodology/naming-convention/"),
  ],
  Body,
};
