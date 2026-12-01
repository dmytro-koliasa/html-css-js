import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Классическая:</strong> block__elem_mod_val.
        </Text>
        <Text>
          <strong>Two Dashes:</strong> block__elem--mod-name_mod-val.
        </Text>
        <Text>
          <strong>CamelCase:</strong> blockName__elemName_modName_modVal.
        </Text>
        <Text>
          <strong>React-стиль:</strong> BlockName-ElemName_modName_modVal.
        </Text>
        <Text>
          <strong>Без пространства имён:</strong> _mod без повторения имени блока, например _active.
        </Text>
        <Text>
          Важен не конкретный вариант, а <strong>один на весь проект</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.search-form__input_size_big { }     /* классический */
.search-form__input--size_big { }    /* two dashes */
.searchForm__input_size_big { }      /* camelCase */
.SearchForm-Input_size_big { }       /* react */`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssBemNotations: ArticleData = {
  id: "bem-notations",
  title: "БЭМ: варианты нотации",
  links: [readAbout("схемы именования", "https://ru.bem.info/methodology/naming-convention/")],
  Body,
};
