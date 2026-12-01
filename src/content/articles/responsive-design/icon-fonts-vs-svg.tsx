import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Иконочный шрифт:</strong> иконки это символы шрифта. <strong>Плюсы:</strong>{" "}
          красятся через color, масштабируются через font-size, один файл. <strong>Минусы:</strong>{" "}
          одноцветные, скринридеры могут читать их как странные символы, пока шрифт грузится видно
          пустые квадраты, выравнивание и сглаживание хуже, нужен весь файл шрифта ради нескольких
          иконок.
        </Text>
        <Text>
          <strong>SVG-иконки:</strong> <strong>плюсы:</strong> чёткие, можно несколько цветов и
          анимация, доступны через title и aria, подключаются по одной. <strong>Минусы:</strong>{" "}
          больше разметки или запросов (если не использовать спрайт).
        </Text>
        <Text>
          <strong>Сейчас</strong> обычно выбирают SVG.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- иконочный шрифт -->
<i class="icon icon-search"></i>

<!-- SVG: декоративная иконка скрыта от скринридеров -->
<svg aria-hidden="true" width="20" height="20"><use href="sprite.svg#search"></use></svg>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignIconFontsVsSvg: ArticleData = {
  id: "icon-fonts-vs-svg",
  title: "Иконочные шрифты и SVG",
  links: [readAbout("SVG-иконки", "https://developer.mozilla.org/ru/docs/Web/SVG")],
  Body,
};
