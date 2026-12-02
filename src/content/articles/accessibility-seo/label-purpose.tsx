import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>label</strong> даёт полю <strong>название</strong>, которое читает скринридер, и{" "}
          <strong>увеличивает область клика</strong>: щелчок по подписи ставит фокус или переключает
          флажок.
        </Text>
        <Text>
          <strong>Связать с полем:</strong> атрибутом <strong>for</strong>, равным{" "}
          <strong>id поля</strong>, либо <strong>вложив</strong> поле в label.
        </Text>
        <Text>
          <strong>placeholder не заменяет подпись:</strong> он пропадает при вводе и слабый по
          контрасту.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<label for="name">Имя</label>
<input id="name">

<label>
   <input type="checkbox"> Запомнить меня
</label>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoLabelPurpose: ArticleData = {
  id: "label-purpose",
  title: "Зачем нужен label",
  links: [
    readAbout(
      "label",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label",
    ),
  ],
  Body,
};
