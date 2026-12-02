import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>OpenGL</strong> это <strong>кроссплатформенный API для 2D и 3D графики</strong> на
          видеокарте. <strong>OpenGL ES</strong> его версия для мобильных и встраиваемых устройств,
          на ней основан WebGL.
        </Text>
        <Text>
          <strong>Преимущества WebGL:</strong> <strong>аппаратное ускорение</strong>, высокая
          скорость при огромном числе объектов, 3D в браузере <strong>без плагинов</strong>, единый
          код для разных систем, полный контроль над отрисовкой, доступ к шейдерам.
        </Text>
        <Text>
          <strong>Недостатки:</strong> сложнее Canvas 2D, нужно много кода, поддержка зависит от
          видеокарты и драйверов.
        </Text>
        <Text>
          <strong>Библиотеки</strong> (three.js, Babylon.js) скрывают сложность.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: схема работы
const gl = canvas.getContext("webgl2");   // версия на основе OpenGL ES 3.0`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiWebglAdvantages: ArticleData = {
  id: "webgl-advantages",
  title: "Преимущества WebGL и OpenGL",
  links: [
    readAbout("WebGL", "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API"),
    readAbout("OpenGL", "https://www.opengl.org/"),
  ],
  Body,
};
