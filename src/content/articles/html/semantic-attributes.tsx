import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Смысловые атрибуты <strong>уточняют значение элемента или связи между элементами</strong>.
        </Text>
        <Text>
          <strong>Язык и текст:</strong> lang, dir, translate, title, alt.
        </Text>
        <Text>
          <strong>Связи:</strong> href, rel, hreflang, label for, scope и headers в таблицах, cite.
        </Text>
        <Text>
          <strong>Данные и формы:</strong> datetime у time, value у data, type, name, required,
          autocomplete.
        </Text>
        <Text>
          <strong>Доступность:</strong> role и aria-*. Сами по себе{" "}
          <strong>class и id смысла не добавляют</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<time datetime="2026-12-31T23:59">под Новый год</time>

<a href="/license" rel="license">Лицензия</a>

<input type="email" name="email" autocomplete="email" required>

<p translate="no">GitHub</p>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const semanticAttributes: ArticleData = {
  id: "semantic-attributes",
  title: "Семантические атрибуты",
  links: [readAbout("атрибуты", "https://html.spec.whatwg.org/multipage/dom.html")],
  Body,
};
