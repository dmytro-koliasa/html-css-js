import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>fieldset</strong> объединяет связанные поля, а <strong>legend</strong> (первый
          внутри) даёт группе название.
        </Text>
        <Text>
          <strong>fieldset disabled</strong> отключает сразу все поля группы, кроме тех, что лежат в
          первом legend.
        </Text>
        <Text>
          <strong>label</strong> это подпись поля. Связать её можно двумя способами:{" "}
          <strong>for="id поля"</strong> или <strong>вложить поле внутрь label</strong>.
        </Text>
        <Text>
          <strong>Зачем:</strong> клик по подписи активирует поле, а скринридер озвучивает его
          название. placeholder подпись не заменяет.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<fieldset>
   <legend>Доставка</legend>

   <label for="city">Город</label>
   <input id="city" name="city">

   <label>
      <input type="radio" name="way" value="post"> Почта
   </label>
   <label>
      <input type="radio" name="way" value="courier"> Курьер
   </label>
</fieldset>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const fieldsetLabel: ArticleData = {
  id: "fieldset-label",
  title: "fieldset, legend и label",
  links: [
    readAbout("fieldset", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/fieldset"),
    readAbout("label", "https://developer.mozilla.org/ru/docs/Web/HTML/Element/label"),
  ],
  Body,
};
