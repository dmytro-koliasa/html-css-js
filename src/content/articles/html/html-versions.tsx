import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <Subsection title="Основные отличия">
      <Text>
        <strong>HTML 1</strong>: так называют самые ранние версии начала 1990-х. Официального
        стандарта с таким номером не было.
      </Text>
      <Text>
        <strong>HTML 2.0</strong> (ноябрь 1995, RFC 1866 от IETF): первое формальное описание уже
        сложившейся практики, включая формы.
      </Text>
      <Text>
        <strong>HTML 3.0</strong> так и не был принят. <strong>HTML 3.2</strong> (январь 1997,
        рекомендация W3C): таблицы, апплеты, обтекание картинок текстом.
      </Text>
      <Text>
        <strong>HTML 4.0</strong> (декабрь 1997) принёс таблицы стилей, скрипты и больше
        мультимедиа. <strong>4.01</strong> (декабрь 1999) в основном исправил ошибки.{" "}
        <strong>Версии 4.2 не было.</strong>
      </Text>
      <Text>
        <strong>XHTML 1.0</strong> (январь 2000): тот же HTML 4.01, переписанный по правилам XML.
      </Text>
      <Text>
        <strong>HTML5</strong> (октябрь 2014): семантические элементы, <strong>video</strong>,{" "}
        <strong>audio</strong>, <strong>canvas</strong>, новые типы полей и API, короткий doctype.
      </Text>
      <Text>
        <strong>HTML 5.1</strong> (ноябрь 2016) и <strong>5.2</strong> (декабрь 2017): доработки
        HTML5; в 5.2 появились, например, элемент <strong>dialog</strong> и поддержка
        JavaScript-модулей. <strong>HTML 5.3</strong> остался черновиком.
      </Text>
      <Text>
        Все эти версии W3C заменены или отозваны.{" "}
        <strong>Актуален только HTML Living Standard от WHATWG, без номера версии.</strong>
      </Text>
    </Subsection>
  );
}

export const htmlVersions: ArticleData = {
  id: "html-versions",
  title: "Версии HTML",
  links: [
    readAbout("историю HTML", "https://html.spec.whatwg.org/multipage/introduction.html"),
    readAbout("HTML5", "https://developer.mozilla.org/ru/docs/Glossary/HTML5"),
  ],
  Body,
};
