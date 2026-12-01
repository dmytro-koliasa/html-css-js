import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          Как браузер разбирает документ, решает <strong>MIME-тип, а не doctype</strong>:{" "}
          <strong>text/html</strong> разбирается как HTML, <strong>application/xhtml+xml</strong>{" "}
          как XML.
        </Text>
        <Text>
          В XML-синтаксисе нужно <strong>пространство имён (xmlns)</strong>, все элементы должны
          быть закрыты, значения атрибутов взяты в кавычки, а имена HTML-элементов написаны в нижнем
          регистре. Doctype необязателен.
        </Text>
        <Text>
          <strong>Ошибки:</strong> HTML-парсер их исправляет, а в XML даже мелкая синтаксическая
          ошибка не даст странице отобразиться полностью.
        </Text>
        <Text>
          Стандарт HTML <strong>не рекомендует</strong> использовать XML-синтаксис.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <Text>HTML5:</Text>
        <CodeBlock lang="html">{`<!DOCTYPE html>
<html lang="ru">
<head>
   <meta charset="utf-8">
   <title>Страница</title>
</head>
<body>
   <p>Первая строка<br>вторая</p>
</body>
</html>`}</CodeBlock>
        <Text>XHTML (отдаётся с типом application/xhtml+xml):</Text>
        <CodeBlock lang="xml">{`<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" lang="ru" xml:lang="ru">
<head>
   <title>Страница</title>
</head>
<body>
   <p>Первая строка<br />вторая</p>
</body>
</html>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const html5VsXhtml: ArticleData = {
  id: "html5-vs-xhtml",
  title: "HTML5 и XHTML",
  links: [
    readAbout("XHTML", "https://developer.mozilla.org/ru/docs/Glossary/XHTML"),
    readAbout("XML-синтаксис HTML", "https://html.spec.whatwg.org/multipage/xhtml.html"),
  ],
  Body,
};
