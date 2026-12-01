import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Ошибка состоит из <strong>сообщения</strong>, <strong>фрагмента кода</strong> и{" "}
          <strong>стека вызовов</strong>.
        </Text>
        <Text>
          <strong>Фрагмент</strong> показывает место вызова, из которого пришла ошибка, со стрелками
          ^^^ под ним.
        </Text>
        <Text>
          <strong>Стек</strong> это строки вида <strong>файл строка:столбец имя</strong>: от самого
          внутреннего вызова к корню. Последняя строка <strong>root stylesheet</strong> это корневой
          файл.
        </Text>
        <Text>
          <strong>Что делать:</strong> прочитать сообщение, открыть указанный файл и строку, затем
          при необходимости подняться по цепочке миксинов и функций.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`"size must be positive, got -5px"
  ╷
4 │    @include mixins.size(-5px);
  │    ^^^^^^^^^^^^^^^^^^^^^^^^^^
  ╵
  main.scss 4:4  root stylesheet`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssProcessingSassStackTrace: ArticleData = {
  id: "sass-stack-trace",
  title: "Чтение стека ошибок Sass",
  links: [readAbout("ошибки Sass", "https://sass-lang.com/documentation/at-rules/error/")],
  Body,
};
