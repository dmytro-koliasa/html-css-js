import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Пользователь должен иметь возможность <strong>увеличивать страницу</strong>: это нужно
          людям с плохим зрением.
        </Text>
        <Text>
          <strong>Правильно:</strong> width=device-width, initial-scale=1, без ограничений масштаба.
        </Text>
        <Text>
          <strong>Не используйте</strong> user-scalable=no и maximum-scale меньше 2. По MDN, WCAG
          требует как минимум двукратного увеличения, а лучше разрешать до пятикратного.
        </Text>
        <Text>
          <strong>WCAG 1.4.4</strong> требует, чтобы текст можно было увеличить{" "}
          <strong>до 200%</strong> без потери содержимого и функций.
        </Text>
        <Text>
          Браузеры могут игнорировать запрет (iOS 10 и новее делает это по умолчанию), но
          рассчитывать на это нельзя.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- хорошо -->
<meta name="viewport" content="width=device-width, initial-scale=1">

<!-- плохо: нельзя увеличить -->
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no, maximum-scale=1">`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignViewportAccessibility: ArticleData = {
  id: "viewport-accessibility",
  title: "Доступный meta viewport",
  links: [
    readAbout(
      "meta viewport и масштабирование",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport",
    ),
    readAbout(
      "WCAG, изменение размера текста",
      "https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html",
    ),
  ],
  Body,
};
