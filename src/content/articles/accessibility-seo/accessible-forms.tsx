import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Подписи:</strong> у каждого поля свой <strong>label</strong>.
        </Text>
        <Text>
          <strong>Группы:</strong> связанные поля в <strong>fieldset</strong> с{" "}
          <strong>legend</strong>.
        </Text>
        <Text>
          <strong>Подсказки и ошибки:</strong> связывать с полем через{" "}
          <strong>aria-describedby</strong>, сообщать о проблеме текстом, а не только цветом.
          Обязательные поля помечать (<strong>required</strong>).
        </Text>
        <Text>
          <strong>Автозаполнение:</strong> атрибут <strong>autocomplete</strong>.
        </Text>
        <Text>
          <strong>Внутри form</strong> могут быть любые потоковые элементы:{" "}
          <strong>
            input, button, select, textarea, label, fieldset, legend, output, datalist
          </strong>
          , а также обычные заголовки и абзацы. <strong>Порядок в DOM</strong> должен совпадать с{" "}
          <strong>логичным порядком Tab</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<form>
   <fieldset>
      <legend>Контакты</legend>

      <label for="email">Почта</label>
      <input id="email" type="email" required autocomplete="email" aria-describedby="email-hint">
      <p id="email-hint">Мы не присылаем рекламу.</p>
   </fieldset>

   <button>Отправить</button>
</form>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoAccessibleForms: ArticleData = {
  id: "accessible-forms",
  title: "Доступные формы",
  links: [readAbout("доступные формы", "https://www.w3.org/WAI/tutorials/forms/")],
  Body,
};
