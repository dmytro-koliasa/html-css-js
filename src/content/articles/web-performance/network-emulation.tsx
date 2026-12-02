import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>В браузере:</strong> <strong>DevTools, вкладка Network</strong>: готовые профили
          (Fast 4G, Slow 4G, 3G, Offline) и свои, где задают задержку и скорость.{" "}
          <strong>Потерю пакетов и их перестановку</strong> можно задать в{" "}
          <strong>собственном профиле</strong> (поля Packet loss и Packet reordering).
        </Text>
        <Text>
          <strong>На уровне системы:</strong> <strong>tc netem</strong> в Linux (задержка, потери,
          перестановка, дублирование), <strong>Network Link Conditioner</strong> в macOS,{" "}
          <strong>Clumsy</strong> в Windows.
        </Text>
        <Text>
          <strong>Прокси и сервисы:</strong> <strong>Charles Proxy</strong> (ограничение скорости),{" "}
          <strong>Toxiproxy</strong>, <strong>WebPageTest</strong> (профили подключения), мобильные
          эмуляторы.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="bash">{`# Linux: задержка 100 мс, потеря 5% пакетов, перестановка 25%
sudo tc qdisc add dev eth0 root netem delay 100ms loss 5% reorder 25% 50%

# вернуть как было
sudo tc qdisc del dev eth0 root`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webPerformanceNetworkEmulation: ArticleData = {
  id: "network-emulation",
  title: "Эмуляция проблем с сетью",
  links: [
    readAbout("ограничение сети", "https://developer.chrome.com/docs/devtools/settings/throttling"),
  ],
  Body,
};
