import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Веб-доступность (accessibility, a11y)</strong> это возможность пользоваться сайтом{" "}
          <strong>всем людям</strong>, в том числе с нарушениями зрения, слуха, моторики, внимания,
          а также при временных ограничениях (сломанная рука, яркое солнце) и на разных устройствах.
        </Text>
        <Text>
          <strong>Почему важно:</strong> это <strong>права людей</strong>, в ряде стран и{" "}
          <strong>закон</strong>, шире аудитория, а улучшения помогают всем (подписи к видео,
          крупный контраст, удобная клавиатура).
        </Text>
        <Text>
          <strong>WCAG</strong> (Web Content Accessibility Guidelines) это{" "}
          <strong>рекомендации W3C по доступности контента</strong>. Критерии имеют{" "}
          <strong>уровни соответствия A, AA и AAA</strong>. Чаще всего требуют AA. Актуальная версия
          2.2.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- доступно: настоящая кнопка с текстом -->
<button type="button">Закрыть</button>

<!-- недоступно: div без семантики, без клавиатуры -->
<div class="close" onclick="close()">×</div>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoWebAccessibilityWcag: ArticleData = {
  id: "web-accessibility-wcag",
  title: "Веб-доступность и WCAG",
  links: [
    readAbout(
      "доступность",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/What_is_accessibility",
    ),
    readAbout("WCAG", "https://www.w3.org/WAI/standards-guidelines/wcag/"),
  ],
  Body,
};
