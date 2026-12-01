import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>min-width</strong> сравнивается с <strong>шириной области просмотра</strong> (окна
          браузера).
        </Text>
        <Text>
          <strong>min-device-width</strong> сравнивается с{" "}
          <strong>шириной экрана устройства</strong>. Она не зависит от размера окна.
        </Text>
        <Text>
          <strong>Что лучше:</strong> <strong>min-width.</strong> Сайт должен подстраиваться под
          доступное место, а не под экран: окно может быть меньше экрана (разделённый экран, окно на
          десктопе).
        </Text>
        <Text>
          Признаки device-width и device-height <strong>устарели</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="css">{`/* правильно: следует за размером окна */
@media (min-width: 768px) { }

/* устарело: смотрит на экран, а не на окно */
@media (min-device-width: 768px) { }`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignDeviceWidth: ArticleData = {
  id: "device-width",
  title: "min-device-width и min-width",
  links: [
    readAbout(
      "width",
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/width",
    ),
  ],
  Body,
};
