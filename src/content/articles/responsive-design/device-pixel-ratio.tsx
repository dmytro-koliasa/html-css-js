import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Device Pixel Ratio (DPR)</strong> это отношение{" "}
          <strong>физических пикселей к CSS-пикселям</strong>: 1, 1.5, 2, 3.
        </Text>
        <Text>
          <strong>Зачем ввели:</strong> когда экраны стали плотнее, страницы с размерами в пикселях
          оказывались <strong>микроскопическими</strong>. DPR позволил{" "}
          <strong>сохранить привычные размеры</strong> текста и элементов, а детали рисовать чётче.
        </Text>
        <Text>
          <strong>Что решает:</strong> размер интерфейса остаётся удобным, а графика с поддержкой
          DPR <strong>не размывается</strong>. Для этого картинкам нужно больше физических пикселей.
        </Text>
        <Text>
          DPR <strong>меняется при масштабировании страницы</strong> на компьютере.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const dpr = window.devicePixelRatio;

// чёткий canvas на экранах высокой плотности
canvas.width = 300 * dpr;
canvas.height = 150 * dpr;
canvas.style.width = '300px';
canvas.style.height = '150px';
canvas.getContext('2d').scale(dpr, dpr);`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignDevicePixelRatio: ArticleData = {
  id: "device-pixel-ratio",
  title: "Device Pixel Ratio",
  links: [
    readAbout(
      "devicePixelRatio",
      "https://developer.mozilla.org/ru/docs/Web/API/Window/devicePixelRatio",
    ),
  ],
  Body,
};
