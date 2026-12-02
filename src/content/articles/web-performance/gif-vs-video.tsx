import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Видео лучше.</strong> При тех же кадрах файл видео (MP4, WebM){" "}
          <strong>в разы меньше</strong> GIF.
        </Text>
        <Text>
          <strong>Почему:</strong> GIF хранит <strong>каждый кадр отдельно</strong>, без сжатия
          между кадрами, и <strong>не более 256 цветов</strong>. Видеокодеки{" "}
          <strong>сжимают изменения между кадрами</strong> и используют аппаратное декодирование, а
          значит меньше трафика и нагрузки на процессор.
        </Text>
        <Text>
          <strong>Как заменить:</strong> тег <strong>video</strong> с атрибутами, которые повторяют
          поведение GIF: <strong>autoplay, loop, muted, playsinline</strong>.
        </Text>
        <Text>
          <strong>Когда GIF оправдан:</strong> очень короткие и маленькие анимации, места, где
          нельзя вставить видео (некоторые почтовые клиенты).
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<!-- вместо <img src="demo.gif"> -->
<video autoplay loop muted playsinline width="480" height="270">
   <source src="demo.webm" type="video/webm">
   <source src="demo.mp4" type="video/mp4">
</video>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceGifVsVideo: ArticleData = {
  id: "gif-vs-video",
  title: "Анимированный GIF или видео",
  links: [readAbout("заменить GIF видео", "https://web.dev/articles/replace-gifs-with-videos")],
  Body,
};
