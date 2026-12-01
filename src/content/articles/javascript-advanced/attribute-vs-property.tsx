import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Атрибут</strong> записан <strong>в HTML</strong> и всегда строка. Читается через
          getAttribute и setAttribute.
        </Text>
        <Text>
          <strong>Свойство</strong> это поле <strong>DOM-объекта</strong> в JavaScript с любым типом
          значения (булево, число, объект).
        </Text>
        <Text>
          <strong>Синхронизация частичная.</strong> id, href, src отражаются в обе стороны.{" "}
          <strong>value у input:</strong> атрибут хранит начальное значение, а свойство{" "}
          <strong>текущее</strong>. <strong>checked:</strong> атрибут это состояние по умолчанию.{" "}
          <strong>class и className:</strong> разные имена. <strong>Булевы атрибуты</strong>{" "}
          (disabled) в свойстве true и false.
        </Text>
        <Text>
          <strong>data-атрибуты</strong> доступны через <strong>dataset</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: нужна страница
const input = document.querySelector("input");
input.setAttribute("value", "A");
input.value = "B";

console.log(input.getAttribute("value"));   // A
console.log(input.value);                   // B
console.log(input.defaultValue);            // A
console.log(typeof input.disabled);         // boolean`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptAdvancedAttributeVsProperty: ArticleData = {
  id: "attribute-vs-property",
  title: "Атрибут и свойство",
  links: [
    readAbout(
      "атрибуты и свойства",
      "https://developer.mozilla.org/en-US/docs/Web/API/Element/getAttribute",
    ),
  ],
  Body,
};
