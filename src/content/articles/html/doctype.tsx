import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Doctype</strong> это объявление в самом начале документа. По стандарту оно{" "}
          <strong>обязательно</strong>. Перед ним допустимы только BOM, комментарии и пробелы.
        </Text>
        <Text>
          <strong>Зачем нужен сейчас:</strong> чтобы браузер отображал страницу по стандартам. Без
          doctype включается <strong>режим совместимости (quirks mode)</strong>, который повторяет
          поведение старых браузеров.
        </Text>
        <Text>
          <strong>Зачем был нужен раньше:</strong> в HTML 4 и XHTML 1.0 он указывал на DTD, то есть
          набор правил, по которому проверяли документ.
        </Text>
        <Text>
          Режимов три: <strong>no-quirks</strong> (стандартный), <strong>limited-quirks</strong>{" "}
          (почти стандартный) и <strong>quirks</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- HTML5, стандартный режим. Регистр не важен -->
<!DOCTYPE html>

<!-- для генераторов, которые не умеют писать короткий вариант -->
<!DOCTYPE html SYSTEM "about:legacy-compat">

<!-- почти стандартный режим -->
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"
  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<!-- режим совместимости: нет адреса DTD -->
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">`}</CodeBlock>
        <CodeBlock>{`// проверить режим текущей страницы
document.compatMode; // "CSS1Compat" - стандартный или почти стандартный
                     // "BackCompat" - режим совместимости`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const doctype: ArticleData = {
  id: "doctype",
  title: "Doctype",
  links: [
    readAbout("Doctype", "https://developer.mozilla.org/ru/docs/Glossary/Doctype"),
    readAbout(
      "режимы совместимости",
      "https://developer.mozilla.org/ru/docs/Web/HTML/Guides/Quirks_mode_and_standards_mode",
    ),
  ],
  Body,
};
