import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Минификация</strong> убирает <strong>пробелы, комментарии, лишние символы</strong>{" "}
          и сокращает имена, не меняя поведения. Файл становится <strong>меньше</strong>, поэтому
          быстрее скачивается и разбирается.
        </Text>
        <Text>
          <strong>Обфускация</strong> намеренно <strong>запутывает код</strong>, чтобы его было
          трудно прочитать. Может <strong>увеличить</strong> размер и замедлить код, защитой не
          является.
        </Text>
        <Text>
          <strong>Сжатие:</strong> минифицированный файл всё равно сжимается gzip или Brotli, и
          выигрыш от обоих <strong>суммируется</strong>, хотя доля экономии от минификации после
          сжатия меньше.
        </Text>
        <Text>
          <strong>HTTP/2</strong> не отменяет минификацию: байты по-прежнему передаются, и меньше
          байт значит быстрее.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// до
function calculateTotal(price, quantity) {
   // умножаем цену на количество
   return price * quantity;
}

// после (terser)
function calculateTotal(a,l){return a*l}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceMinification: ArticleData = {
  id: "minification",
  title: "Минификация и обфускация",
  links: [
    readAbout("минификация", "https://developer.mozilla.org/en-US/docs/Glossary/Minification"),
  ],
  Body,
};
