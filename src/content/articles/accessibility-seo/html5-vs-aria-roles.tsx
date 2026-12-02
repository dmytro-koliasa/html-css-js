import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>Структурные элементы HTML5</strong> (header, nav, main, aside, footer, section,
          form) <strong>уже имеют встроенные роли</strong> и работают в браузерах и скринридерах без
          добавок.
        </Text>
        <Text>
          <strong>Роли ARIA</strong> (атрибут role){" "}
          <strong>добавляют или переопределяют смысл</strong> там, где нужного элемента нет,
          например для составных виджетов (tablist, dialog).
        </Text>
        <Text>
          <strong>Первое правило ARIA:</strong> если есть <strong>нативный элемент</strong>,
          используйте его, а не role.
        </Text>
        <Text>
          <strong>Соответствие:</strong> header это banner (на верхнем уровне страницы), nav это
          navigation, main это main, aside это complementary, footer это contentinfo (на верхнем
          уровне), section это region (если у него есть название), form это form (если есть
          название).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- лучше: нативные элементы -->
<header>...</header>
<nav aria-label="Основное меню">...</nav>
<main>...</main>

<!-- то же через роли: лишний код -->
<div role="banner">...</div>
<div role="navigation" aria-label="Основное меню">...</div>
<div role="main">...</div>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const accessibilitySeoHtml5VsAriaRoles: ArticleData = {
  id: "html5-vs-aria-roles",
  title: "Структурные элементы HTML5 и роли ARIA",
  links: [
    readAbout(
      "роли ARIA",
      "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles",
    ),
    readAbout("области страницы", "https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/"),
  ],
  Body,
};
