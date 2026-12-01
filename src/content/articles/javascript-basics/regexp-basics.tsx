import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Регулярное выражение</strong> (RegExp) это шаблон для поиска и замены в строке.
          Литерал <strong>/шаблон/флаги</strong> или конструктор <strong>new RegExp()</strong>.
        </Text>
        <Text>
          <strong>Флаги:</strong> <strong>g</strong> все совпадения, <strong>i</strong> без учёта
          регистра, <strong>m</strong> ^ и $ работают по строкам, <strong>s</strong> точка включает
          перевод строки, <strong>u</strong> полная поддержка Unicode, <strong>y</strong> поиск
          строго с позиции (sticky), <strong>d</strong> индексы совпадений, <strong>v</strong>{" "}
          расширенный режим Unicode.
        </Text>
        <Text>
          <strong>Группы:</strong> (...) нумерованные, (?&lt;имя&gt;...) именованные.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`console.log("10-20 and 30-40".match(/(\\d{2})-(\\d{2})/g));      // [ '10-20', '30-40' ]
console.log("Hello".match(/hello/i) !== null);                   // true
console.log("a\\nb".match(/^b$/m) !== null);                      // true
console.log(/a.b/s.test("a\\nb"));                                // true
console.log("2026-12-31".replace(/(\\d+)-(\\d+)-(\\d+)/, "$3.$2.$1")); // 31.12.2026

const { groups } = /(?<year>\\d{4})-(?<month>\\d{2})/.exec("2026-12");
console.log(groups.year, groups.month);                          // 2026 12`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsRegexpBasics: ArticleData = {
  id: "regexp-basics",
  title: "Регулярные выражения и флаги",
  links: [
    readAbout(
      "регулярные выражения",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions",
    ),
  ],
  Body,
};
