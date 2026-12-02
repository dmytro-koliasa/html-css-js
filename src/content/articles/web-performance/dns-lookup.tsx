import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>DNS lookup</strong> это <strong>превращение имени домена в IP-адрес</strong>. Он
          нужен <strong>перед первым запросом</strong> к каждому новому домену и занимает от
          десятков до сотен миллисекунд.
        </Text>
        <Text>
          <strong>Чем больше доменов, тем больше задержек</strong>, поэтому сторонние ресурсы
          тормозят загрузку.
        </Text>
        <Text>
          <strong>dns-prefetch</strong> заранее запускает разрешение имени, пока браузер занят
          другим. <strong>preconnect</strong> идёт дальше и сразу устанавливает{" "}
          <strong>соединение целиком</strong> (DNS, TCP, TLS). Применяйте его для немногих важных
          доменов.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<link rel="dns-prefetch" href="https://analytics.example.com">
<link rel="preconnect" href="https://cdn.example.com" crossorigin>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceDnsLookup: ArticleData = {
  id: "dns-lookup",
  title: "DNS lookup и dns-prefetch",
  links: [
    readAbout(
      "dns-prefetch",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/dns-prefetch",
    ),
    readAbout(
      "preconnect",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preconnect",
    ),
  ],
  Body,
};
