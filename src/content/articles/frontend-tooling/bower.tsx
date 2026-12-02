import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Bower</strong> это менеджер пакетов <strong>для клиентских библиотек</strong>{" "}
          (jQuery, Bootstrap), который качал их в папку <strong>bower_components</strong>. Не
          занимался сборкой.
        </Text>
        <Text>
          <strong>Отличия от npm:</strong> у Bower <strong>плоское дерево зависимостей</strong>,
          один пакет одной версии, а у npm <strong>вложенные зависимости</strong> (разные версии
          одного пакета). npm работает с модулями и сборщиками, Bower отдаёт готовые файлы.
        </Text>
        <Text>
          <strong>Сейчас:</strong> Bower почти не используется. На его сайте сказано, что проект
          поддерживается, но для фронтенда советуют <strong>Yarn и Vite</strong>, т.е.
          npm-экосистему.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`bower install jquery        # в bower_components
npm install jquery          # в node_modules`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingBower: ArticleData = {
  id: "bower",
  title: "Bower",
  links: [readAbout("Bower", "https://bower.io/")],
  Body,
};
