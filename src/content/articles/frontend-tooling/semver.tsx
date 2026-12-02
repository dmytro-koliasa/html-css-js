import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Semantic Versioning</strong> это формат версии <strong>MAJOR.MINOR.PATCH</strong>{" "}
          (например, 2.4.1): <strong>MAJOR</strong> меняют при{" "}
          <strong>несовместимых изменениях</strong>, <strong>MINOR</strong> при{" "}
          <strong>новых возможностях с обратной совместимостью</strong>, <strong>PATCH</strong> при{" "}
          <strong>исправлениях ошибок</strong>.
        </Text>
        <Text>
          <strong>Альтернативы:</strong> <strong>CalVer</strong> (по дате, 2026.12), порядковые
          номера сборок, «ZeroVer» (0.x навсегда).
        </Text>
        <Text>
          <strong>Почему важно:</strong> на SemVer опираются <strong>диапазоны версий</strong> в
          package.json: менеджер решает, какие обновления можно ставить автоматически.
        </Text>
        <Text>
          <strong>Префиксы:</strong> <strong>^1.2.3</strong> разрешает обновление до{" "}
          <strong>любой версии 1.x.x</strong> (минорные и патч), но <strong>не новый MAJOR</strong>.{" "}
          <strong>~1.2.3</strong> разрешает только <strong>патчи (1.2.x)</strong>. Для версий 0.x{" "}
          <strong>^0.2.3</strong> разрешает только патчи (0.2.x). <strong>\</strong>* означает{" "}
          <strong>любую версию</strong>, а не «major». Точная версия без префикса фиксирует её.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`// проверено пакетом semver
const check = {
   "^1.2.3 → 1.9.0": true,
   "^1.2.3 → 2.0.0": false,
   "~1.2.3 → 1.2.9": true,
   "~1.2.3 → 1.3.0": false,
   "^0.2.3 → 0.3.0": false,
   "* → 9.9.9": true,
};
console.log(Object.keys(check).length);        // 6`}</CodeBlock>
        <CodeBlock lang="json">{`{
   "dependencies": {
      "caret": "^1.2.3",
      "tilde": "~1.2.3",
      "exact": "1.2.3",
      "any": "*"
   }
}`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const frontendToolingSemver: ArticleData = {
  id: "semver",
  title: "Семантическое версионирование",
  links: [
    readAbout("SemVer", "https://semver.org/lang/ru/"),
    readAbout(
      "диапазоны версий npm",
      "https://docs.npmjs.com/cli/v10/configuring-npm/package-json#dependencies",
    ),
  ],
  Body,
};
