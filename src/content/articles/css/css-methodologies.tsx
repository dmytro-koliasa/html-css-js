import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Зачем:</strong> в CSS всё <strong>глобально</strong>. Без правил появляются
          конфликты имён, войны специфичности, зависимость от вложенности и мёртвый код.
        </Text>
        <Text>
          <strong>БЭМ:</strong> блоки, элементы и модификаторы. Решает конфликты имён и держит
          специфичность низкой.
        </Text>
        <Text>
          <strong>OOCSS:</strong> отделяет структуру от оформления и контейнер от содержимого, чтобы{" "}
          <strong>переиспользовать</strong> стили.
        </Text>
        <Text>
          <strong>SMACSS:</strong> делит правила на категории: base, layout, module, state, theme.
        </Text>
        <Text>
          <strong>Atomic / utility-first</strong> (например, Tailwind): маленькие классы на одно
          действие. Нет роста CSS и конфликтов имён.
        </Text>
        <Text>
          <strong>ITCSS:</strong> слои от общих к частным, чтобы управлять каскадом.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- БЭМ -->
<button class="button button_theme_dark">ОК</button>

<!-- OOCSS -->
<button class="btn skin-dark">ОК</button>

<!-- utility-first -->
<button class="p-2 bg-black text-white">ОК</button>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssMethodologies: ArticleData = {
  id: "css-methodologies",
  title: "Методологии CSS",
  links: [
    readAbout(
      "организацию CSS",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Organizing",
    ),
    readAbout("БЭМ", "https://ru.bem.info/methodology/"),
  ],
  Body,
};
