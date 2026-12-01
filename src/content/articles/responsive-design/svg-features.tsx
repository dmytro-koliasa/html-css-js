import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Возможности:</strong> масштабирование без потерь, стилизация CSS,{" "}
          <strong>интерактивность</strong> и анимация, градиенты, маски, фильтры, малый вес простых
          картинок, хорошая <strong>доступность</strong> (текст и title доступны).
        </Text>
        <Text>
          <strong>Недостатки:</strong> <strong>не для фотографий</strong>; сложные рисунки
          превращаются в тяжёлые файлы; много узлов нагружает браузер; текст зависит от шрифтов;{" "}
          <strong>SVG-файл может содержать скрипты</strong>, поэтому чужие файлы нельзя вставлять
          inline без проверки.
        </Text>
        <Text>
          <strong>Ограничения способа подключения:</strong> в img и CSS-фоне скрипты и внешние
          ресурсы не работают, а стилизовать содержимое снаружи нельзя.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`svg path {
   fill: currentColor;      /* цвет берётся из color родителя */
}

svg:hover path {
   fill: tomato;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignSvgFeatures: ArticleData = {
  id: "svg-features",
  title: "Возможности и недостатки SVG",
  links: [readAbout("SVG", "https://developer.mozilla.org/ru/docs/Web/SVG")],
  Body,
};
