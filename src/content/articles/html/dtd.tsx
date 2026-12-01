import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>DTD</strong> (Document Type Definition) это формальное описание языка разметки:{" "}
          <strong>какие элементы и атрибуты разрешены и как их можно вкладывать</strong>. Пришло из
          SGML, используется и в XML.
        </Text>
        <Text>
          <strong>Практический смысл:</strong> по DTD валидатор проверял документы HTML 4 и XHTML
          1.0. Браузеры по DTD страницу не проверяют: от doctype им важен только режим отображения.
        </Text>
        <Text>
          В HTML 4.01 три варианта: <strong>Strict</strong> (без устаревающих элементов и атрибутов
          оформления), <strong>Transitional</strong> (с ними) и <strong>Frameset</strong> (для
          фреймов).
        </Text>
        <Text>
          <strong>HTML5 не основан на SGML, поэтому DTD у него нет.</strong>
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN"
  "http://www.w3.org/TR/html4/strict.dtd">

<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
  "http://www.w3.org/TR/html4/loose.dtd">

<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Frameset//EN"
  "http://www.w3.org/TR/html4/frameset.dtd">`}</CodeBlock>
        <Text>Так выглядят правила внутри самого DTD:</Text>
        <CodeBlock lang="xml">{`<!-- UL: оба тега обязательны (- -), внутри один или больше LI -->
<!ELEMENT UL - - (LI)+>

<!-- P: закрывающий тег можно опустить (- O), внутри строчное содержимое -->
<!ELEMENT P - O (%inline;)*>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const dtd: ArticleData = {
  id: "dtd",
  title: "DTD",
  links: [readAbout("DTD в HTML 4.01", "https://www.w3.org/TR/html401/sgml/dtd.html")],
  Body,
};
