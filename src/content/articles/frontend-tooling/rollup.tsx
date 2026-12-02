import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Rollup</strong> это <strong>сборщик модулей, ориентированный на ES-модули</strong>
          . Хорошо <strong>удаляет неиспользуемый код (tree shaking)</strong> и даёт{" "}
          <strong>чистый компактный результат</strong> без лишней обвязки.
        </Text>
        <Text>
          <strong>Форматы вывода:</strong> <strong>es</strong>, <strong>cjs</strong>,{" "}
          <strong>iife</strong>, <strong>umd</strong>.
        </Text>
        <Text>
          <strong>Сравнение с webpack:</strong> Rollup проще и удобнее для{" "}
          <strong>библиотек</strong>. webpack сильнее для <strong>приложений</strong>: много типов
          ресурсов, горячая замена, богатая экосистема загрузчиков. У Rollup тоже есть плагины и
          разбиение на части. На Rollup построена сборка в <strong>Vite</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// rollup.config.mjs
export default {
   input: "src/main.js",
   output: { file: "dist/bundle.js", format: "iife", name: "App" },
};`}</CodeBlock>
        <CodeBlock>{`// результат для src/main.js, где import { add } from "./math.js"
(function () {
   'use strict';
   const add = (a, b) => a + b;
   console.log(add(1, 2));
})();`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingRollup: ArticleData = {
  id: "rollup",
  title: "Rollup",
  links: [readAbout("Rollup", "https://rollupjs.org/introduction/")],
  Body,
};
