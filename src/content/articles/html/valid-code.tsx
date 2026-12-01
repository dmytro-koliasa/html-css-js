import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Предсказуемость:</strong> на невалидной разметке браузер сам достраивает DOM, и
          стили или скрипты могут сработать не так, как ожидалось.
        </Text>
        <Text>
          <strong>Отладка и поддержка:</strong> проверка помогает найти причину проблемы, а код по
          стандарту проще поддерживать и меньше риск, что он сломается в будущем.
        </Text>
        <Text>
          <strong>Доступность:</strong> правильная структура помогает скринридерам.
        </Text>
        <Text>
          <strong>Валидный не значит хороший.</strong> Успешная проверка не говорит о качестве
          семантики, удобстве и скорости страницы.
        </Text>
      </Subsection>
      <Subsection title="Как проверить:">
        <Text>
          <strong>validator.w3.org</strong>: проверка по адресу, файлу или вставленному коду.
        </Text>
        <Text>
          <strong>Nu Html Checker</strong> и линтеры (<strong>html-validate</strong>,{" "}
          <strong>HTMLHint</strong>): в редакторе, перед коммитом и в CI.
        </Text>
        <CodeBlock lang="bash">{`# линтер из npm
npx html-validate "dist/**/*.html"

# Nu Html Checker (нужна Java)
java -jar vnu.jar index.html`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const validCode: ArticleData = {
  id: "valid-code",
  title: "Зачем нужен валидный код",
  links: [
    readAbout("пользу валидации", "https://validator.w3.org/docs/why.html"),
    readAbout("онлайн-проверку", "https://validator.w3.org/nu/"),
  ],
  Body,
};
