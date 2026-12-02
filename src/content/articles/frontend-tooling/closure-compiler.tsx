import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Closure Compiler</strong> это инструмент Google, который{" "}
          <strong>
            разбирает JavaScript, анализирует его, удаляет мёртвый код и переписывает и сжимает
            остаток
          </strong>
          . Он также проверяет синтаксис и типы.
        </Text>
        <Text>
          <strong>Режимы:</strong> <strong>WHITESPACE_ONLY</strong>, <strong>SIMPLE</strong> (по
          умолчанию) и <strong>ADVANCED</strong>. Самое сильное сжатие даёт{" "}
          <strong>ADVANCED</strong>, но код <strong>должен быть написан с расчётом на него</strong>:
          компилятор переименовывает и удаляет свойства объектов, иначе всё сломается.
        </Text>
        <Text>
          <strong>Статус:</strong> проект развивается.{" "}
          <strong>NPM-пакеты Google не выпускает</strong>, их собирают сторонние люди.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`java -jar closure-compiler.jar --compilation_level ADVANCED --js app.js --js_output_file app.min.js`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingClosureCompiler: ArticleData = {
  id: "closure-compiler",
  title: "Google Closure Compiler",
  links: [readAbout("Closure Compiler", "https://github.com/google/closure-compiler")],
  Body,
};
