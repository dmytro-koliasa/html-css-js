import { codeToTokens, type BundledLanguage } from "shiki";

type Props = {
  /** Исходный код. Пробелы и переносы строк выводятся как есть */
  children: string;
  lang?: BundledLanguage;
};

// Серверный компонент: подсветка выполняется при сборке и не добавляет JS в браузер
export default async function CodeBlock({ children, lang = "js" }: Props) {
  const { tokens } = await codeToTokens(children, {
    lang,
    // Цвета обеих тем попадают в CSS-переменные, нужную выбирают стили
    themes: { light: "github-light", dark: "github-dark-high-contrast" },
    defaultColor: false,
  });

  return (
    <pre className="code-block">
      <code>
        {tokens.map((line, lineIndex) => (
          <span key={lineIndex}>
            {lineIndex > 0 && "\n"}
            {line.map((token) => (
              <span key={token.offset} className="code-block__token" style={token.htmlStyle}>
                {token.content}
              </span>
            ))}
          </span>
        ))}
      </code>
    </pre>
  );
}
