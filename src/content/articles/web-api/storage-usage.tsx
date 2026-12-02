import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Cookie</strong> читают и пишут через <strong>document.cookie</strong>. Запись{" "}
          <strong>добавляет или обновляет одну cookie</strong>, чтение возвращает{" "}
          <strong>все</strong> в одной строке «имя=значение; имя=значение». Удалить можно, поставив{" "}
          <strong>max-age=0</strong>.
        </Text>
        <Text>
          <strong>Web Storage:</strong> методы <strong>setItem</strong>, <strong>getItem</strong>,{" "}
          <strong>removeItem</strong>, <strong>clear</strong>. Значения всегда строки, отсутствующий
          ключ даёт <strong>null</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`document.cookie = "theme=dark; path=/; max-age=3600; SameSite=Lax";
document.cookie = "lang=ru; path=/";

const cookies = Object.fromEntries(document.cookie.split("; ").map((c) => c.split("=")));
console.log(cookies.theme);                      // dark
console.log(Object.keys(cookies).sort());        // ["lang","theme"]

document.cookie = "theme=; path=/; max-age=0";   // удалить
console.log(document.cookie);                    // lang=ru
document.cookie = "lang=; path=/; max-age=0";`}</CodeBlock>
        <CodeBlock>{`localStorage.setItem("user", JSON.stringify({ name: "Аня" }));
console.log(JSON.parse(localStorage.getItem("user")).name);   // Аня
console.log(localStorage.getItem("missing"));                 // null

sessionStorage.setItem("step", 2);
console.log(typeof sessionStorage.getItem("step"));           // string

localStorage.removeItem("user");
sessionStorage.clear();
console.log(localStorage.length);                             // 0`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiStorageUsage: ArticleData = {
  id: "storage-usage",
  title: "Работа с cookie и Web Storage",
  links: [
    readAbout(
      "document.cookie",
      "https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie",
    ),
    readAbout(
      "localStorage",
      "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
    ),
  ],
  Body,
};
