import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Custom elements</strong> это собственные HTML-элементы, поведение которых задано
          JavaScript-классом.
        </Text>
        <Text>
          <strong>Имя:</strong> начинается с маленькой латинской буквы,{" "}
          <strong>содержит дефис</strong>, без заглавных букв.
        </Text>
        <Text>
          <strong>Автономный элемент</strong> наследуется от <strong>HTMLElement</strong>.{" "}
          <strong>Расширенный встроенный</strong> наследуется от класса этого элемента (например,
          HTMLButtonElement), объявляется с extends и подключается через is. Safari расширенные
          встроенные элементы не поддерживает.
        </Text>
        <Text>
          <strong>Ошибки define():</strong> неверное имя даёт SyntaxError, повтор имени или класса
          NotSupportedError, а не конструктор TypeError.
        </Text>
        <Text>
          Необъявленный элемент не вызывает ошибки: он ведёт себя как{" "}
          <strong>пустая обёртка</strong> без своего поведения. Если класс не наследует HTMLElement,
          элемент <strong>не «оживёт»</strong>: ошибка появится при его создании.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`class HelloWorld extends HTMLElement {
   connectedCallback() {
      this.textContent = 'Привет!';
   }
}
customElements.define('hello-world', HelloWorld);

class ConfirmButton extends HTMLButtonElement {}
customElements.define('confirm-button', ConfirmButton, { extends: 'button' });

customElements.define('hello', class extends HTMLElement {}); // SyntaxError: нет дефиса`}</CodeBlock>
        <CodeBlock lang="html">{`<hello-world></hello-world>
<button is="confirm-button">Удалить</button>`}</CodeBlock>
        <CodeBlock lang="css">{`/* скрыть элемент, пока он не объявлен */
hello-world:not(:defined) {
   visibility: hidden;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const customElementsArticle: ArticleData = {
  id: "custom-elements",
  title: "Custom Elements",
  links: [
    readAbout(
      "пользовательские элементы",
      "https://developer.mozilla.org/ru/docs/Web/API/Web_components/Using_custom_elements",
    ),
  ],
  Body,
};
