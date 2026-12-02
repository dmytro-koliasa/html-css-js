import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>POUR</strong> это четыре принципа доступности WCAG.
        </Text>
        <Text>
          <strong>Perceivable (воспринимаемость):</strong> информацию можно воспринять разными
          чувствами: альтернативы для картинок и видео, достаточный контраст.
        </Text>
        <Text>
          <strong>Operable (управляемость):</strong> интерфейсом можно управлять разными способами,
          в том числе <strong>с клавиатуры</strong>, хватает времени, нет мигающего контента.
        </Text>
        <Text>
          <strong>Understandable (понятность):</strong> текст и поведение понятны и предсказуемы,
          помощь при ошибках ввода.
        </Text>
        <Text>
          <strong>Robust (надёжность):</strong> контент работает с разными браузерами и{" "}
          <strong>вспомогательными технологиями</strong>, помогает корректная разметка.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<img src="chart.png" alt="Продажи выросли на 20% за квартал">     <!-- P -->
<button type="button">Отправить</button>                           <!-- O: фокус и клавиатура -->
<label for="email">Почта</label>                                   <!-- U: понятная подпись -->
<input id="email" type="email" autocomplete="email">               <!-- R: стандартные элементы -->`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoPour: ArticleData = {
  id: "pour",
  title: "Принципы POUR",
  links: [
    readAbout(
      "принципы WCAG",
      "https://www.w3.org/WAI/WCAG22/Understanding/intro#understanding-the-four-principles-of-accessibility",
    ),
  ],
  Body,
};
