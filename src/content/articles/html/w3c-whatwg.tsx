import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <Subsection title="Основные отличия">
      <Text>
        <strong>W3C</strong> (World Wide Web Consortium) это организация, которая разрабатывает
        веб-стандарты и публикует их в виде <strong>Recommendation</strong>: зафиксированных версий.
      </Text>
      <Text>
        <strong>WHATWG</strong> это сообщество, основанное в 2004 году участниками из Apple, Mozilla
        и Opera. Его руководящая группа состоит из представителей Apple, Google, Microsoft и
        Mozilla.
      </Text>
      <Text>
        <strong>Living Standard</strong> это стандарт без номеров версий:{" "}
        <strong>один документ, который постоянно обновляется</strong>. При каждом изменении
        сохраняется его неизменяемый снимок.
      </Text>
      <Text>
        Раньше W3C выпускал отдельные версии (HTML 4.01, 5, 5.1, 5.2), а WHATWG вёл живой стандарт,
        и документы расходились.
      </Text>
      <Text>
        <strong>С 2019 года стандарты HTML и DOM одни, и ведёт их WHATWG.</strong> W3C участвует в
        работе и утверждает снимки (Review Drafts) как свои рекомендации, но отдельную версию HTML
        больше не выпускает.
      </Text>
    </Subsection>
  );
}

export const w3cWhatwg: ArticleData = {
  id: "w3c-whatwg",
  title: "W3C и WHATWG",
  links: [
    readAbout("W3C", "https://developer.mozilla.org/ru/docs/Glossary/W3C"),
    readAbout("WHATWG", "https://developer.mozilla.org/ru/docs/Glossary/WHATWG"),
    readAbout(
      "соглашение 2019 года",
      "https://www.w3.org/blog/2019/w3c-and-whatwg-to-work-together-to-advance-the-open-web-platform/",
    ),
  ],
  Body,
};
