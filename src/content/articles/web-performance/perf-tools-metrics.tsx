import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Инструменты:</strong> <strong>Lighthouse</strong> (в DevTools и из консоли),{" "}
          <strong>PageSpeed Insights</strong> (лабораторные данные и данные реальных пользователей),{" "}
          <strong>WebPageTest</strong> (водопад запросов, разные сети), вкладки{" "}
          <strong>Network</strong> и <strong>Performance</strong> в DevTools,{" "}
          <strong>Chrome UX Report</strong>, библиотека <strong>web-vitals</strong> для сбора данных
          у пользователей.
        </Text>
        <Text>
          <strong>Метрики Core Web Vitals:</strong> <strong>LCP</strong> (отрисовка крупнейшего
          элемента, хорошо до 2,5 с), <strong>INP</strong> (отклик на действия, до 200 мс),{" "}
          <strong>CLS</strong> (сдвиги макета, до 0,1).
        </Text>
        <Text>
          <strong>Другие:</strong> <strong>FCP</strong> (первая отрисовка), <strong>TTFB</strong>{" "}
          (первый байт ответа), <strong>TBT</strong> (блокировка потока),{" "}
          <strong>Speed Index</strong>.
        </Text>
        <Text>
          <strong>Баг производительности ищут</strong> в Performance (долгие задачи, пересчёты),
          Network (тяжёлые и медленные запросы), Memory (утечки).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// skip: нужна страница в браузере
new PerformanceObserver((list) => {
   for (const entry of list.getEntries()) console.log("LCP:", entry.startTime);
}).observe({ type: "largest-contentful-paint", buffered: true });`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformancePerfToolsMetrics: ArticleData = {
  id: "perf-tools-metrics",
  title: "Инструменты и метрики производительности",
  links: [
    readAbout("Core Web Vitals", "https://web.dev/articles/vitals"),
    readAbout("Lighthouse", "https://developer.chrome.com/docs/lighthouse/overview"),
  ],
  Body,
};
