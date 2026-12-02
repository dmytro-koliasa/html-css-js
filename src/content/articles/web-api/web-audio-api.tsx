import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Web Audio API</strong> нужен для{" "}
          <strong>генерации, обработки и воспроизведения звука</strong> в браузере: игры, редакторы,
          синтезаторы, визуализаторы. Для простого проигрывания достаточно элемента audio.
        </Text>
        <Text>
          <strong>AudioContext</strong> это <strong>контекст звуковой системы</strong>: контейнер, в
          котором создают <strong>узлы</strong> (nodes) и соединяют их в граф «источник → эффекты →
          выход». Выход это <strong>context.destination</strong>.
        </Text>
        <Text>
          <strong>Узлы:</strong> OscillatorNode (генератор), GainNode (громкость), BiquadFilterNode
          (фильтр), PannerNode (позиция), AnalyserNode (анализ), источники из файлов и элемента
          audio.
        </Text>
        <Text>
          <strong>Автовоспроизведение:</strong> контекст может быть в состоянии{" "}
          <strong>suspended</strong> до действия пользователя. Тогда вызывают{" "}
          <strong>resume()</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const ctx = new AudioContext();

const oscillator = ctx.createOscillator();
const gain = ctx.createGain();
gain.gain.value = 0.2;

oscillator.connect(gain);
gain.connect(ctx.destination);
// oscillator.start();                      // по действию пользователя

console.log(typeof ctx.sampleRate);          // number
console.log(gain.gain.value.toFixed(1));     // 0.2`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiWebAudioApi: ArticleData = {
  id: "web-audio-api",
  title: "Web Audio API и AudioContext",
  links: [
    readAbout("Web Audio API", "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API"),
    readAbout("AudioContext", "https://developer.mozilla.org/en-US/docs/Web/API/AudioContext"),
  ],
  Body,
};
