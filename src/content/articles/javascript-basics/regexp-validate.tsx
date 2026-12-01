import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Проверка:</strong> метод <strong>test()</strong> возвращает true или false. Чтобы
          проверялась <strong>вся строка</strong>, шаблон оборачивают в <strong>^ и $</strong>.
        </Text>
        <Text>
          <strong>Строка в регулярное выражение:</strong> <strong>new RegExp(строка, флаги)</strong>
          . В строке нужно <strong>экранировать обратные слэши</strong>, а пользовательский текст
          экранируют специальной заменой, иначе символы вроде точки станут частью шаблона.
        </Text>
        <Text>
          <strong>Осторожно:</strong> сложные выражения (почта, URL) легко написать неверно, лучше
          использовать встроенные проверки браузера (type="email") и проверку на сервере.
        </Text>
        <Text>
          <strong>Флаг g</strong> у объекта RegExp хранит позицию (lastIndex), поэтому повторный
          test() может дать другой результат.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const isTime = (s) => /^([01]\\d|2[0-3]):[0-5]\\d$/.test(s);
console.log(isTime("23:59"));             // true
console.log(isTime("24:00"));             // false

const escapeRegExp = (s) => s.replace(/[.*+?^\${}()|[\\]\\\\]/g, "\\\\$&");
const re = new RegExp(escapeRegExp("a.b"), "g");
console.log("a.b axb a.b".match(re));     // [ 'a.b', 'a.b' ]

const global = /a/g;
console.log(global.test("a"));            // true
console.log(global.test("a"));            // false`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const javascriptBasicsRegexpValidate: ArticleData = {
  id: "regexp-validate",
  title: "Проверка строки регулярным выражением",
  links: [
    readAbout(
      "RegExp",
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp",
    ),
  ],
  Body,
};
