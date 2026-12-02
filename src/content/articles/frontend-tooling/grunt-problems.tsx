import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Динамическая конфигурация:</strong> конфиг Grunt это{" "}
          <strong>статический объект</strong>. Значения можно подставлять шаблонами (&lt;%= pkg.name
          %&gt;), но <strong>построить задачи на лету</strong> по результатам других задач неудобно,
          а логика размазана между конфигом и кодом.
        </Text>
        <Text>
          <strong>Файловая система:</strong> каждая задача{" "}
          <strong>читает файлы с диска и записывает результат обратно</strong>. Промежуточные
          результаты хранятся <strong>во временных файлах</strong>, и сборка из нескольких шагов
          делает много лишнего ввода и вывода, из-за этого <strong>медленнее потоков в Gulp</strong>
          , которые передают данные в памяти.
        </Text>
        <Text>
          <strong>Прочее:</strong> подробные конфиги, зависимость от множества отдельных плагинов,
          отставание от современных сборщиков.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="text">{`Grunt:  sass → (файл на диске) → autoprefixer → (файл) → cssmin → (файл)
Gulp:   sass → autoprefixer → cssnano  (данные передаются потоком в памяти)`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingGruntProblems: ArticleData = {
  id: "grunt-problems",
  title: "Проблемы Grunt",
  links: [readAbout("настройка Grunt", "https://gruntjs.com/configuring-tasks")],
  Body,
};
