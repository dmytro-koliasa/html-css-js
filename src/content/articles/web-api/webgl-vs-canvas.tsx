import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection title="Основные отличия">
        <Text>
          <strong>WebGL</strong> это <strong>низкоуровневый API для графики на видеокарте</strong>{" "}
          (GPU), построенный на <strong>OpenGL ES</strong>. Рисует 2D и 3D через{" "}
          <strong>шейдеры</strong>.
        </Text>
        <Text>
          <strong>Canvas 2D</strong> это <strong>высокоуровневый API для 2D</strong>: готовые методы
          (fillRect, arc, drawImage), проще, но возможности ограничены.
        </Text>
        <Text>
          <strong>Как создать WebGL-приложение:</strong> используется{" "}
          <strong>тот же элемент canvas</strong>, но контекст берут вызовом{" "}
          <strong>getContext("webgl")</strong> вместо "2d". Один canvas даёт{" "}
          <strong>только один тип контекста</strong>. Результат WebGL можно потом нарисовать на
          2D-canvas через drawImage.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<canvas id="c" width="100" height="50"></canvas>`}</CodeBlock>
        <CodeBlock>{`const canvas = document.getElementById("c");
const gl = canvas.getContext("webgl");

console.log(gl !== null);                    // true
console.log(canvas.getContext("2d"));        // null`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiWebglVsCanvas: ArticleData = {
  id: "webgl-vs-canvas",
  title: "WebGL и Canvas",
  links: [readAbout("WebGL", "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API")],
  Body,
};
