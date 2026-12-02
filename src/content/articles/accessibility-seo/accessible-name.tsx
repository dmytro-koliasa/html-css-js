import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Доступное имя</strong> это то, что скринридер <strong>называет</strong>{" "}
          пользователю при фокусе на элементе.
        </Text>
        <Text>
          <strong>Когда подпись есть на экране:</strong> связать через <strong>label for</strong>,
          вложенный label, или <strong>aria-labelledby</strong>, указав id видимого текста. Тогда не
          приходится дублировать текст.
        </Text>
        <Text>
          <strong>Когда видимой подписи нет:</strong> <strong>aria-label</strong> (скрытое название)
          или текст в visually-hidden. Для картинки это alt.
        </Text>
        <Text>
          <strong>Приоритет:</strong> aria-labelledby имеет приоритет над остальными способами, в
          том числе над aria-label и нативной подписью. Описание, а не название, задаёт{" "}
          <strong>aria-describedby</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- есть видимая подпись -->
<h2 id="search-title">Поиск по сайту</h2>
<section aria-labelledby="search-title">...</section>

<!-- видимой подписи нет -->
<button aria-label="Закрыть окно">×</button>
<input type="search" aria-label="Поиск">`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoAccessibleName: ArticleData = {
  id: "accessible-name",
  title: "Связь элемента и подписи",
  links: [
    readAbout(
      "доступное имя",
      "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-labelledby",
    ),
  ],
  Body,
};
