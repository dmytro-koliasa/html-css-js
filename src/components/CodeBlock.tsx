import type { CSSProperties } from "react";
import { codeToTokens, type BundledLanguage, type ThemedToken } from "shiki";

type Props = {
  /** Исходный код. Пробелы и переносы строк сохраняются */
  children: string;
  lang?: BundledLanguage | "text";
};

// Отделяет отступ строки от кода, чтобы перенос не мог случиться сразу после пробелов
function splitIndent(line: ThemedToken[]) {
  const text = line.map((token) => token.content).join("");
  const indent = text.slice(0, text.length - text.trimStart().length);

  let skip = indent.length;
  const tokens = line.flatMap((token) => {
    const content = token.content.slice(skip);
    skip = Math.max(0, skip - token.content.length);
    return content ? [{ ...token, content }] : [];
  });

  return { indent, tokens };
}

// Серверный компонент: подсветка выполняется при сборке и не добавляет JS в браузер
export default async function CodeBlock({ children, lang = "js" }: Props) {
  const { tokens } = await codeToTokens(children, {
    lang,
    // Цвета обеих тем попадают в CSS-переменные, нужную выбирают стили
    themes: { light: "github-light", dark: "github-dark-high-contrast" },
    defaultColor: false,
  });
  const lines = tokens.map(splitIndent);

  return (
    <pre className="code-block">
      <code>
        {lines.map(({ indent, tokens }, lineIndex) => (
          <span
            key={lineIndex}
            className="code-block__line"
            style={{ "--indent": indent.length } as CSSProperties}
          >
            {indent && <span className="code-block__indent">{indent}</span>}
            {tokens.map((token) => (
              <span key={token.offset} className="code-block__token" style={token.htmlStyle}>
                {token.content}
              </span>
            ))}
            {lineIndex < lines.length - 1 && "\n"}
          </span>
        ))}
      </code>
    </pre>
  );
}
