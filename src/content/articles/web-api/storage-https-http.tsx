import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Нет.</strong> Web Storage привязано к <strong>источнику</strong> (протокол, хост и
          порт). <strong>http://site.com</strong> и <strong>https://site.com</strong> это{" "}
          <strong>разные источники</strong>, поэтому у каждого свой localStorage.
        </Text>
        <Text>
          Данные, сохранённые на HTTPS-странице, <strong>со страницы по HTTP не прочитать</strong>,
          и наоборот.
        </Text>
        <Text>То же относится к разным поддоменам и портам.</Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`console.log(new URL("http://site.com").origin === new URL("https://site.com").origin);   // false
console.log(new URL("https://site.com/a").origin === new URL("https://site.com/b").origin);   // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiStorageHttpsHttp: ArticleData = {
  id: "storage-https-http",
  title: "localStorage и HTTPS и HTTP",
  links: [
    readAbout(
      "политика одного источника",
      "https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy",
    ),
  ],
  Body,
};
