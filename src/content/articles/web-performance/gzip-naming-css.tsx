import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>gzip ищет повторяющиеся последовательности</strong>, поэтому{" "}
          <strong>единообразный код сжимается лучше</strong>.
        </Text>
        <Text>
          <strong>Соглашение об именах:</strong> одинаковые префиксы и шаблоны классов (БЭМ:
          card__title, card__text) создают больше повторов.
        </Text>
        <Text>
          <strong>Порядок свойств в CSS:</strong> если в правилах свойства идут{" "}
          <strong>в одном и том же порядке</strong> (например, по алфавиту), одинаковые фрагменты
          встречаются чаще, и сжатие улучшается. Разный порядок тех же свойств даёт разные строки.
        </Text>
        <Text>
          <strong>Практически:</strong> выигрыш небольшой, его не стоит ради этого приносить в
          жертву читаемость, но единый стиль и сортировка свойств линтером помогают.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* порядок разный: повторов меньше */
.a { color: red; margin: 0; padding: 0; }
.b { padding: 0; color: red; margin: 0; }

/* порядок один: повторов больше */
.a { color: red; margin: 0; padding: 0; }
.b { color: red; margin: 0; padding: 0; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceGzipNamingCss: ArticleData = {
  id: "gzip-naming-css",
  title: "gzip, именование и порядок свойств CSS",
  links: [
    readAbout("сжатие", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression"),
  ],
  Body,
};
