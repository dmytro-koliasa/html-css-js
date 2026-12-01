import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Картинки обычно <strong>самая тяжёлая часть страницы</strong>.
        </Text>
        <Text>
          <strong>Скорость:</strong> меньший вес значит быстрее загрузка, особенно на мобильном
          интернете.
        </Text>
        <Text>
          <strong>Деньги и трафик:</strong> пользователь не платит за ненужные мегабайты, а вы за
          исходящий трафик.
        </Text>
        <Text>
          <strong>Метрики и SEO:</strong> тяжёлые картинки ухудшают Largest Contentful Paint.
        </Text>
        <Text>
          <strong>Что делать:</strong> подобрать <strong>формат</strong>, <strong>размер</strong>{" "}
          (не больше, чем показывается), <strong>степень сжатия</strong>, подключить ленивую
          загрузку.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<img src="photo.webp" width="800" height="600" alt="Горы" loading="lazy">`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const responsiveDesignImageOptimization: ArticleData = {
  id: "image-optimization",
  title: "Зачем оптимизировать изображения",
  links: [readAbout("оптимизация изображений", "https://web.dev/learn/images")],
  Body,
};
