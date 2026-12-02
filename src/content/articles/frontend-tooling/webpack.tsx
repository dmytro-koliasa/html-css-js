import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>webpack</strong> это <strong>сборщик модулей</strong>: он строит{" "}
          <strong>граф зависимостей</strong> от точки входа (<strong>entry</strong>), собирает все
          модули в один или несколько файлов (<strong>bundle</strong>) и по пути преобразует их.
        </Text>
        <Text>
          <strong>Основные понятия:</strong> <strong>entry</strong> (откуда начинать),{" "}
          <strong>output</strong> (куда писать), <strong>loaders</strong> (обработчики файлов:
          sass-loader, css-loader, babel-loader), <strong>plugins</strong> (дополнительные
          возможности: MiniCssExtractPlugin), <strong>mode</strong> (development или production).
        </Text>
        <Text>
          <strong>Возможности:</strong> разбиение на части (code splitting),{" "}
          <strong>удаление неиспользуемого кода (tree shaking)</strong>, горячая замена модулей,
          хеши в именах файлов.
        </Text>
        <Text>
          <strong>Сборка JS и SCSS:</strong> JavaScript импортирует SCSS, а цепочка загрузчиков
          компилирует его в CSS, который выносится в отдельный файл.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// webpack.config.js
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
   mode: "production",
   entry: "./src/index.js",
   output: { path: __dirname + "/dist", filename: "bundle.js" },
   module: {
      rules: [
         {
            test: /\\.scss$/,
            use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
         },
      ],
   },
   plugins: [new MiniCssExtractPlugin({ filename: "style.css" })],
};`}</CodeBlock>
        <CodeBlock>{`// src/index.js
import "./style.scss";
import { add } from "./math.js";

console.log(add(1, 2));`}</CodeBlock>
        <CodeBlock lang="bash">{`npm install --save-dev webpack webpack-cli sass sass-loader css-loader mini-css-extract-plugin
npx webpack`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingWebpack: ArticleData = {
  id: "webpack",
  title: "webpack",
  links: [readAbout("webpack", "https://webpack.js.org/concepts/")],
  Body,
};
