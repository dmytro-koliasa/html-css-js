import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>SVGO</strong> убирает ненужное: метаданные редакторов, комментарии, пустые группы,
          скрытые элементы, лишние пробелы, и упрощает пути.
        </Text>
        <Text>
          <strong>Вручную:</strong> уменьшить точность координат, заменить несколько фигур одним
          path, оставить <strong>viewBox</strong> вместо жёстких width и height.
        </Text>
        <Text>
          <strong>Сжатие на сервере:</strong> SVG это текст, поэтому gzip или brotli уменьшают его в
          разы.
        </Text>
        <Text>
          <strong>Спрайты</strong> собирают много иконок в один файл.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`npx svgo -f icons/ -o icons-min/`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignSvgOptimize: ArticleData = {
  id: "svg-optimize",
  title: "Оптимизация SVG",
  links: [readAbout("SVGO", "https://github.com/svg/svgo")],
  Body,
};
