import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Mobile-first:</strong> базовые стили для маленького экрана, а на более крупных их{" "}
          <strong>расширяют через min-width</strong>.
        </Text>
        <Text>
          <strong>Desktop-first:</strong> базовые стили для большого экрана, а на меньших их{" "}
          <strong>переопределяют через max-width</strong>.
        </Text>
        <Text>
          <strong>device-width</strong> не нужен ни там, ни там: он устарел и смотрит на экран, а не
          на окно.
        </Text>
        <Text>
          <strong>Не смешивайте</strong> подходы в одном проекте: правила начинают конфликтовать.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* mobile-first */
.card { padding: 8px; }

@media (min-width: 768px)  { .card { padding: 16px; } }
@media (min-width: 1200px) { .card { padding: 24px; } }`}</CodeBlock>
        <CodeBlock lang="css">{`/* desktop-first */
.card { padding: 24px; }

@media (max-width: 1199px) { .card { padding: 16px; } }
@media (max-width: 767px)  { .card { padding: 8px; } }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignMobileFirstQueries: ArticleData = {
  id: "mobile-first-queries",
  title: "Условия для mobile-first и desktop-first",
  links: [
    readAbout(
      "адаптивный дизайн",
      "https://developer.mozilla.org/ru/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
    ),
  ],
  Body,
};
