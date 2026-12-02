import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Уместен:</strong> медиаплееры, игры, видеозвонки,{" "}
          <strong>звуковая обратная связь на действие пользователя</strong>, уведомления, если
          пользователь их включил.
        </Text>
        <Text>
          <strong>Автовоспроизведение со звуком</strong> браузеры <strong>блокируют</strong>: оно
          разрешено, если пользователь уже взаимодействовал со страницей, либо звук отключён (
          <strong>muted</strong>).
        </Text>
        <Text>
          <strong>Доступность:</strong> если звук играет автоматически{" "}
          <strong>дольше трёх секунд</strong>, нужен способ его{" "}
          <strong>остановить или убавить</strong> (WCAG 1.4.2). Нельзя запускать неожиданно.
        </Text>
        <Text>
          <strong>Практика:</strong> по умолчанию без звука, элементы управления, уважение к
          настройкам, запасной вариант в виде текста или субтитров.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<video src="promo.mp4" autoplay muted loop playsinline></video>

<audio src="music.mp3" controls></audio>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiSoundOnWeb: ArticleData = {
  id: "sound-on-web",
  title: "Когда звук уместен в вебе",
  links: [
    readAbout(
      "политика автовоспроизведения",
      "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay",
    ),
    readAbout(
      "управление звуком в WCAG",
      "https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html",
    ),
  ],
  Body,
};
