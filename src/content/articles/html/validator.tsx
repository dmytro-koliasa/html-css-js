import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Валидатор</strong> это программа, которая проверяет,{" "}
          <strong>соответствует ли разметка правилам стандарта</strong>, и перечисляет ошибки.
        </Text>
        <Text>
          Браузер об ошибках не сообщает: он молча исправляет их, и{" "}
          <strong>дерево DOM может отличаться от того, что написано в коде</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <Text>Невалидный HTML:</Text>
        <CodeBlock lang="html">{`<!-- div нельзя вкладывать в p -->
<p>Текст <div>блок</div></p>

<!-- id должен быть уникальным -->
<span id="user">Аня</span>
<span id="user">Олег</span>

<!-- у картинки нет alt -->
<img src="cat.jpg">

<!-- внутри ссылки не может быть кнопки -->
<a href="/"><button>Домой</button></a>

<!-- div не может быть прямым потомком ul -->
<ul><div>Пункт</div></ul>`}</CodeBlock>
        <Text>Вот что браузер сделает из первой строки:</Text>
        <CodeBlock lang="html">{`<p>Текст </p>
<div>блок</div>
<p></p> <!-- появился лишний пустой абзац -->`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const validator: ArticleData = {
  id: "validator",
  title: "Валидатор HTML",
  links: [
    readAbout("проверку разметки", "https://validator.w3.org/docs/help.html"),
    readAbout("Nu Html Checker", "https://validator.w3.org/nu/about.html"),
  ],
  Body,
};
