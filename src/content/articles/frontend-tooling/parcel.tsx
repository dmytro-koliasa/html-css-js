import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Parcel</strong> это сборщик{" "}
          <strong>с нулевой настройкой (zero configuration)</strong>: ему достаточно указать{" "}
          <strong>точку входа</strong>, чаще всего HTML-файл. Он сам находит подключённые JS, CSS,
          Sass, TypeScript, изображения и обрабатывает их.
        </Text>
        <Text>
          <strong>Возможности:</strong> горячая замена, разбиение на части, оптимизация,
          кеширование, быстрая сборка.
        </Text>
        <Text>
          <strong>Сравнение с webpack:</strong> Parcel <strong>не требует конфигурации</strong>,
          проще начать, но <strong>менее гибок</strong> в тонкой настройке. webpack требует писать
          конфиг, зато даёт полный контроль.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- index.html -->
<link rel="stylesheet" href="./style.scss">
<script type="module" src="./index.js"></script>`}</CodeBlock>
        <CodeBlock lang="bash">{`npm install --save-dev parcel
npx parcel index.html          # режим разработки
npx parcel build index.html    # сборка для продакшена`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingParcel: ArticleData = {
  id: "parcel",
  title: "Parcel",
  links: [readAbout("Parcel", "https://parceljs.org/")],
  Body,
};
