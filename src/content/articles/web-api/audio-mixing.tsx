import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Микширование:</strong> несколько источников, подключённых к одному узлу,{" "}
          <strong>складываются</strong>. Громкость каждого регулируется своим{" "}
          <strong>GainNode</strong>. Для работы с каналами есть <strong>ChannelSplitterNode</strong>{" "}
          (разделить) и <strong>ChannelMergerNode</strong> (объединить), стерео-положение задаёт
          StereoPannerNode.
        </Text>
        <Text>
          <strong>Искажение:</strong> <strong>WaveShaperNode</strong> применяет к сигналу{" "}
          <strong>кривую преобразования</strong> (curve), как в гитарных педалях.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const ctx = new AudioContext();

const makeCurve = (amount) => {
   const curve = new Float32Array(256);
   for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 255 - 1;
      curve[i] = ((1 + amount) * x) / (1 + amount * Math.abs(x));
   }
   return curve;
};

const shaper = ctx.createWaveShaper();
shaper.curve = makeCurve(50);

const a = ctx.createGain();
const b = ctx.createGain();
a.connect(shaper);                       // два источника на один узел
b.connect(shaper);
shaper.connect(ctx.destination);

console.log(shaper.curve.length);        // 256`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiAudioMixing: ArticleData = {
  id: "audio-mixing",
  title: "Микширование и искажение звука",
  links: [
    readAbout("GainNode", "https://developer.mozilla.org/en-US/docs/Web/API/GainNode"),
    readAbout("WaveShaperNode", "https://developer.mozilla.org/en-US/docs/Web/API/WaveShaperNode"),
  ],
  Body,
};
