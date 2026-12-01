import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>transform это одно свойство со списком функций.</strong> Новое объявление{" "}
          <strong>заменяет список целиком</strong>, а не добавляет одну трансформацию.
        </Text>
        <Text>
          Поэтому нужно повторять все функции. <strong>Порядок важен</strong>: поворот с последующим
          сдвигом и наоборот дают разный результат.
        </Text>
        <Text>
          Сейчас есть <strong>отдельные свойства translate, rotate и scale</strong>: их можно менять
          и анимировать независимо.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`.box { transform: translateX(50px); }
.box:hover { transform: rotate(10deg); }                    /* сдвиг пропал */
.box:hover { transform: translateX(50px) rotate(10deg); }   /* верно */

/* независимые свойства */
.box { translate: 50px; }
.box:hover { rotate: 10deg; }                               /* сдвиг остался */`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssTransformOverrides: ArticleData = {
  id: "transform-overrides",
  title: "Почему transform перезаписывается",
  links: [
    readAbout("transform", "https://developer.mozilla.org/ru/docs/Web/CSS/transform"),
    readAbout("translate", "https://developer.mozilla.org/en-US/docs/Web/CSS/translate"),
  ],
  Body,
};
