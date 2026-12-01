import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Каскад</strong> это алгоритм, который из всех объявлений для свойства{" "}
          <strong>выбирает одно победившее</strong>.
        </Text>
        <Text>
          <strong>Специфичность</strong> лишь один из шагов каскада: насколько точен селектор.{" "}
          <strong>Наследование</strong> работает, только когда каскад не дал значения.
        </Text>
        <Text>
          Порядок сравнения: <strong>источник и важность</strong>, затем inline-стиль и{" "}
          <strong>слои (@layer)</strong>, затем <strong>специфичность</strong>, затем{" "}
          <strong>порядок в коде</strong>.
        </Text>
        <Text>
          <strong>Родительские селекторы</strong> долго не добавляли из-за производительности:
          браузеру пришлось бы перепроверять предков при каждом изменении внутри.
        </Text>
        <Text>
          <strong>Сейчас такой селектор есть: :has()</strong>, он поддерживается современными
          браузерами.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`p { color: black; }
p { color: green; }        /* победит: ниже в коде */
.text { color: blue; }     /* победит у p.text: выше специфичность */

/* стилизуем родителя по содержимому */
.card:has(img) {
   padding: 0;
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const cssCssCascade: ArticleData = {
  id: "css-cascade",
  title: "Каскад и основные понятия",
  links: [
    readAbout(
      "каскад",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction",
    ),
    readAbout(":has()", "https://developer.mozilla.org/en-US/docs/Web/CSS/:has"),
  ],
  Body,
};
