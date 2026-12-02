import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Faux bold и faux italic</strong> это начертания, которые{" "}
          <strong>браузер рисует сам</strong>, когда в семействе <strong>нет нужного файла</strong>:
          жирный делается утолщением контура, курсив наклоном букв.
        </Text>
        <Text>
          <strong>Почему плохо:</strong> буквы получаются <strong>искажёнными</strong>, межбуквенные
          расстояния неправильные, выглядит хуже настоящего шрифта.
        </Text>
        <Text>
          <strong>Как добиться нормального жирного:</strong> подключить{" "}
          <strong>настоящий файл</strong> с нужным весом и описать его через{" "}
          <strong>@font-face</strong> с font-weight.
        </Text>
        <Text>
          <strong>Отключить синтез:</strong> <strong>font-synthesis: none</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* нет файла для 700: браузер синтезирует жирный */
@font-face {
   font-family: "Brand";
   src: url("brand-regular.woff2") format("woff2");
   font-weight: 400;
}
h1 { font-weight: 700; }

/* правильно: подключить настоящий жирный файл и запретить подделку */
body { font-synthesis: none; }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceFauxBold: ArticleData = {
  id: "faux-bold",
  title: "Синтезированные начертания",
  links: [
    readAbout("font-synthesis", "https://developer.mozilla.org/en-US/docs/Web/CSS/font-synthesis"),
  ],
  Body,
};
